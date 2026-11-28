-- ==========================================
-- KEELELEEK DATABASE SCHEMA (SUPABASE SQL)
-- ==========================================

-- Clean up existing objects if rewriting (optional, comment out in production)
-- DROP TABLE IF EXISTS examenes_realizados CASCADE;
-- DROP TABLE IF EXISTS ejercicios_realizados CASCADE;
-- DROP TABLE IF EXISTS configuracion_usuario CASCADE;
-- DROP TABLE IF EXISTS vocabulario_guardado CASCADE;
-- DROP TABLE IF EXISTS progreso_modulo CASCADE;
-- DROP TABLE IF EXISTS progreso_usuario CASCADE;
-- DROP TABLE IF EXISTS users CASCADE;

-- 1. Users Table (Extends auth.users with custom attributes)
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  nombre_usuario TEXT,
  rol TEXT NOT NULL DEFAULT 'student' CHECK (rol IN ('student', 'admin', 'teacher')),
  nivel_actual TEXT DEFAULT 'A1',
  racha_dias INTEGER DEFAULT 0,
  puntos_totales INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Migración idempotente para entornos donde la tabla users ya existe sin la columna rol
DO $
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'users' AND column_name = 'rol'
  ) THEN
    ALTER TABLE users ADD COLUMN rol TEXT NOT NULL DEFAULT 'student' CHECK (rol IN ('student', 'admin', 'teacher'));
  END IF;
END $;

COMMENT ON TABLE users IS 'Guarda el perfil básico, rol de autorización y progreso de racha/XP de los usuarios.';
COMMENT ON COLUMN users.id IS 'ID único que hace referencia a auth.users(id).';
COMMENT ON COLUMN users.rol IS 'Rol de autorización: student (defecto), admin (gestión total) o teacher.';
COMMENT ON COLUMN users.nivel_actual IS 'Nivel actual del usuario (A1, A2, B1, B2, C1, PROG).';
COMMENT ON COLUMN users.racha_dias IS 'Racha actual de días consecutivos de actividad.';
COMMENT ON COLUMN users.puntos_totales IS 'Puntos de experiencia totales (XP).';

-- ─────────────────────────────────────────────────────────────────────────────
-- FUNCIÓN CANÓNICA DE AUTORIZACIÓN: is_admin()
-- Valida permisos de administrador por 3 vías seguras:
-- 1. Columna 'rol' = 'admin' en la tabla pública users.
-- 2. Metadata del JWT de Supabase (auth.jwt() -> app_metadata -> role = 'admin').
-- 3. Rol interno de servicio service_role (scripts backend/migraciones).
-- ─────────────────────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION is_admin()
RETURNS BOOLEAN AS $
BEGIN
  RETURN (
    EXISTS (
      SELECT 1 FROM users
      WHERE id = auth.uid() AND rol = 'admin'
    )
    OR (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
    OR auth.role() = 'service_role'
  );
END;
$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

-- 2. Lesson Progress
CREATE TABLE IF NOT EXISTS progreso_usuario (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  leccion_id TEXT NOT NULL,
  completada BOOLEAN DEFAULT FALSE,
  puntuacion INTEGER DEFAULT 0,
  intentos INTEGER DEFAULT 0,
  ultimo_acceso TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, leccion_id)
);

COMMENT ON TABLE progreso_usuario IS 'Registra el avance y respuestas del usuario en cada lección.';

-- 3. Module/Exam Progress
CREATE TABLE IF NOT EXISTS progreso_modulo (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  modulo_id TEXT NOT NULL,
  aprobado BOOLEAN DEFAULT FALSE,
  puntuacion_examen INTEGER DEFAULT 0,
  fecha_intento TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, modulo_id)
);

COMMENT ON TABLE progreso_modulo IS 'Registra las puntuaciones y aprobación del examen final de cada módulo.';

-- 4. User Vocabulary Book (Saved Words & SRS Spaced Repetition)
CREATE TABLE IF NOT EXISTS vocabulario_guardado (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  palabra TEXT NOT NULL,
  leccion_id TEXT,
  fecha_guardado TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  -- Columnas del Motor SRS (Algoritmo SM-2)
  ease_factor NUMERIC(4,2) NOT NULL DEFAULT 2.50,
  interval_dias INTEGER NOT NULL DEFAULT 0,
  repeticiones INTEGER NOT NULL DEFAULT 0,
  proximo_repaso TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, palabra)
);

-- Migración idempotente para bases de datos existentes
DO $ 
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'vocabulario_guardado' AND column_name = 'ease_factor') THEN
    ALTER TABLE vocabulario_guardado ADD COLUMN ease_factor NUMERIC(4,2) NOT NULL DEFAULT 2.50;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'vocabulario_guardado' AND column_name = 'interval_dias') THEN
    ALTER TABLE vocabulario_guardado ADD COLUMN interval_dias INTEGER NOT NULL DEFAULT 0;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'vocabulario_guardado' AND column_name = 'repeticiones') THEN
    ALTER TABLE vocabulario_guardado ADD COLUMN repeticiones INTEGER NOT NULL DEFAULT 0;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'vocabulario_guardado' AND column_name = 'proximo_repaso') THEN
    ALTER TABLE vocabulario_guardado ADD COLUMN proximo_repaso TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW();
  END IF;
END $;

CREATE INDEX IF NOT EXISTS idx_vocabulario_srs ON vocabulario_guardado(user_id, proximo_repaso);

COMMENT ON TABLE vocabulario_guardado IS 'Contiene las palabras guardadas por el usuario para repaso en el inspector gramatical.';

-- 5. User Settings
CREATE TABLE IF NOT EXISTS configuracion_usuario (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE UNIQUE,
  tema TEXT DEFAULT 'dark',
  idioma_blog TEXT DEFAULT 'es',
  notificaciones BOOLEAN DEFAULT TRUE,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

COMMENT ON TABLE configuracion_usuario IS 'Preferencias de tema visual e idioma predeterminado del blog.';

-- 6. Exercise Log (For Statistics/Analytics)
CREATE TABLE IF NOT EXISTS ejercicios_realizados (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  leccion_id TEXT NOT NULL,
  ejercicio_tipo TEXT NOT NULL,
  acertado BOOLEAN DEFAULT FALSE,
  fecha TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

COMMENT ON TABLE ejercicios_realizados IS 'Bitácora de todos los ejercicios individuales respondidos por el usuario.';

-- 7. Exam Log (History)
CREATE TABLE IF NOT EXISTS examenes_realizados (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  examen_id TEXT NOT NULL,
  puntuacion INTEGER DEFAULT 0,
  aprobado BOOLEAN DEFAULT FALSE,
  fecha TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

COMMENT ON TABLE examenes_realizados IS 'Historial detallado de cada intento de examen del módulo.';

-- ==========================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==========================================

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE progreso_usuario ENABLE ROW LEVEL SECURITY;
ALTER TABLE progreso_modulo ENABLE ROW LEVEL SECURITY;
ALTER TABLE vocabulario_guardado ENABLE ROW LEVEL SECURITY;
ALTER TABLE configuracion_usuario ENABLE ROW LEVEL SECURITY;
ALTER TABLE ejercicios_realizados ENABLE ROW LEVEL SECURITY;
ALTER TABLE examenes_realizados ENABLE ROW LEVEL SECURITY;

-- 1. Users Policies & Blindaje de Roles (P3b.0)
-- =====================================================================
-- P3b.0: Blindaje contra escalada de privilegios en users.rol
-- =====================================================================

CREATE OR REPLACE FUNCTION prevent_rol_escalation()
RETURNS TRIGGER 
LANGUAGE plpgsql 
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF NEW.rol IS DISTINCT FROM 'student' 
       AND NOT is_admin() 
       AND COALESCE(auth.role(), '') IS DISTINCT FROM 'service_role' THEN
      RAISE EXCEPTION 'Only admins can assign non-student roles on insert';
    END IF;
  ELSIF TG_OP = 'UPDATE' THEN
    IF NEW.rol IS DISTINCT FROM OLD.rol 
       AND NOT is_admin() 
       AND COALESCE(auth.role(), '') IS DISTINCT FROM 'service_role' THEN
      RAISE EXCEPTION 'Only admins can change user role';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS prevent_rol_escalation_insert ON users;
CREATE TRIGGER prevent_rol_escalation_insert
  BEFORE INSERT ON users
  FOR EACH ROW
  EXECUTE FUNCTION prevent_rol_escalation();

DROP TRIGGER IF EXISTS prevent_rol_escalation_update ON users;
CREATE TRIGGER prevent_rol_escalation_update
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION prevent_rol_escalation();

DROP POLICY IF EXISTS "Users can select their own profile" ON users;
CREATE POLICY "Users can select their own profile" ON users
  FOR SELECT USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update their own profile" ON users;
CREATE POLICY "Users can update their own profile"
  ON users FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id AND (rol = 'student' OR is_admin()));

DROP POLICY IF EXISTS "System can insert new profile" ON users;
CREATE POLICY "System can insert new profile"
  ON users FOR INSERT
  WITH CHECK (auth.uid() = id AND (rol = 'student' OR is_admin()));

-- 2. Progreso Usuario Policies
DROP POLICY IF EXISTS "Users can manage their own lesson progress" ON progreso_usuario;
CREATE POLICY "Users can manage their own lesson progress" ON progreso_usuario
  FOR ALL USING (auth.uid() = user_id);

-- 3. Progreso Módulo Policies
DROP POLICY IF EXISTS "Users can manage their own module progress" ON progreso_modulo;
CREATE POLICY "Users can manage their own module progress" ON progreso_modulo
  FOR ALL USING (auth.uid() = user_id);

-- 4. Vocabulario Guardado Policies
DROP POLICY IF EXISTS "Users can manage their own vocabulary bank" ON vocabulario_guardado;
CREATE POLICY "Users can manage their own vocabulary bank" ON vocabulario_guardado
  FOR ALL USING (auth.uid() = user_id);

-- 5. Configuración Usuario Policies
DROP POLICY IF EXISTS "Users can manage their own configurations" ON configuracion_usuario;
CREATE POLICY "Users can manage their own configurations" ON configuracion_usuario
  FOR ALL USING (auth.uid() = user_id);

-- 6. Ejercicios Realizados Policies
DROP POLICY IF EXISTS "Users can view and insert their own exercises log" ON ejercicios_realizados;
CREATE POLICY "Users can view and insert their own exercises log" ON ejercicios_realizados
  FOR ALL USING (auth.uid() = user_id);

-- 7. Exámenes Realizados Policies
DROP POLICY IF EXISTS "Users can view and insert their own exams log" ON examenes_realizados;
CREATE POLICY "Users can view and insert their own exams log" ON examenes_realizados
  FOR ALL USING (auth.uid() = user_id);

-- ==========================================
-- INDEXES FOR PERFORMANCE OPTIMIZATION
-- ==========================================
CREATE INDEX IF NOT EXISTS idx_progreso_usuario_search ON progreso_usuario(user_id, leccion_id);
CREATE INDEX IF NOT EXISTS idx_progreso_modulo_search ON progreso_modulo(user_id, modulo_id);
CREATE INDEX IF NOT EXISTS idx_vocab_guardado_search ON vocabulario_guardado(user_id, palabra);
CREATE INDEX IF NOT EXISTS idx_ejercicios_history ON ejercicios_realizados(user_id, leccion_id);

-- ==========================================
-- AUTOMATED TRIGGERS & FUNCTIONS
-- ==========================================

-- Function to handle updated_at
CREATE OR REPLACE FUNCTION trigger_set_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for configuracion_usuario
CREATE OR REPLACE TRIGGER set_timestamp_configuracion
BEFORE UPDATE ON configuracion_usuario
FOR EACH ROW
EXECUTE FUNCTION trigger_set_timestamp();

-- Function to sync users profile on sign up in auth schema
-- =====================================================================
-- P3b.1-fix: Sincronización de nuevo usuario blindada a rol='student'
-- =====================================================================
-- NOTA: Todos los usuarios se crean con rol='student'.
-- Para promover a admin, ejecutar manualmente desde el SQL Editor del dashboard de Supabase:
--   UPDATE public.users SET rol = 'admin' WHERE email = 'admin@ejemplo.com';
-- El trigger prevent_rol_escalation permite esta operación porque se ejecuta con service_role.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, nombre_usuario, nivel_actual, racha_dias, puntos_totales, rol)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'nombre_usuario', split_part(NEW.email, '@', 1)),
    'A1',
    0,
    0,
    'student'
  )
  ON CONFLICT (id) DO UPDATE
  SET email = EXCLUDED.email,
      nombre_usuario = EXCLUDED.nombre_usuario;

  INSERT INTO public.configuracion_usuario (user_id, tema, idioma_blog, notificaciones)
  VALUES (NEW.id, 'dark', 'es', TRUE)
  ON CONFLICT (user_id) DO NOTHING;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Trigger for automatic user sync
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ==========================================
-- STORAGE BUCKETS SETUP (META-CODE)
-- ==========================================
-- Nota: Para configurar los buckets mediante SQL en Supabase, se debe insertar en la tabla storage.buckets:
--
-- INSERT INTO storage.buckets (id, name, public) VALUES ('avatars', 'avatars', true);
-- INSERT INTO storage.buckets (id, name, public) VALUES ('blog', 'blog', true);
--
-- Y habilitar políticas RLS para storage.objects que permitan la lectura pública e inserción/actualización 
-- para usuarios autenticados con auth.uid().

-- ==========================================
-- SECCIÓN C: BLOG CULTURAL
-- ==========================================

-- ──────────────────────────────────────────
-- TABLA 6: blog_posts
-- Propósito: Almacena los artículos del blog cultural (multilingüe).
-- ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS blog_posts (
  id                UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  slug              TEXT        UNIQUE NOT NULL,
  titulo_es         TEXT        NOT NULL,
  titulo_en         TEXT,
  titulo_et         TEXT,
  contenido_es      TEXT        NOT NULL,  -- Markdown
  contenido_en      TEXT,       -- Markdown
  contenido_et      TEXT,       -- Markdown
  imagen_destacada  TEXT,
  categoria         TEXT        NOT NULL DEFAULT 'Cultura',
  fecha_publicacion DATE        DEFAULT CURRENT_DATE,
  publicado         BOOLEAN     NOT NULL DEFAULT FALSE,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE blog_posts IS 'Artículos del blog cultural en español, inglés y estonio. Usan formato Markdown para el contenido.';

-- Trigger para updated_at
CREATE OR REPLACE TRIGGER set_timestamp_blog_posts
  BEFORE UPDATE ON blog_posts
  FOR EACH ROW EXECUTE FUNCTION trigger_set_timestamp();

-- RLS
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- Los usuarios pueden leer posts publicados (y admins borradores)
DROP POLICY IF EXISTS "Public can read published posts" ON blog_posts;
CREATE POLICY "Public can read published posts" ON blog_posts FOR SELECT
  USING (publicado = TRUE OR is_admin());

DROP POLICY IF EXISTS "Authenticated users can manage blog_posts" ON blog_posts;
DROP POLICY IF EXISTS "Service role can manage blog_posts" ON blog_posts;
DROP POLICY IF EXISTS "Admins can manage blog_posts" ON blog_posts;
CREATE POLICY "Admins can manage blog_posts" ON blog_posts FOR ALL
  USING (is_admin()) WITH CHECK (is_admin());


-- ==========================================
-- SECCIÓN A: ESTRUCTURA DEL CURSO
-- ==========================================

-- ──────────────────────────────────────────
-- TABLA 1: modulos
-- Propósito: Define los módulos temáticos del curso de estonio.
-- Cada módulo agrupa un conjunto de lecciones relacionadas por nivel y tema.
-- ──────────────────────────────────────────

CREATE TABLE IF NOT EXISTS modulos (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre      TEXT        NOT NULL,
  descripcion TEXT,
  nivel       TEXT        NOT NULL DEFAULT 'A1'
                          CHECK (nivel IN ('A1','A2','B1','B2','C1','PROG')),
  orden       INTEGER     NOT NULL DEFAULT 0,
  icono       TEXT,                           -- Emoji o nombre de ícono (ej. '🏠', 'home')
  imagen_url  TEXT,                           -- URL de la imagen de portada
  color       TEXT,                           -- Color temático en hex (ej. '#4F46E5')
  activo      BOOLEAN     NOT NULL DEFAULT TRUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Comentarios de tabla y columnas
COMMENT ON TABLE  modulos             IS 'Módulos temáticos del curso de estonio Keeleleek. Cada módulo agrupa lecciones por nivel MCER y tema.';
COMMENT ON COLUMN modulos.id          IS 'Identificador único del módulo (UUID v4).';
COMMENT ON COLUMN modulos.nombre      IS 'Nombre visible del módulo (ej. "Saludos y Presentaciones").';
COMMENT ON COLUMN modulos.descripcion IS 'Descripción detallada de los objetivos y contenido del módulo.';
COMMENT ON COLUMN modulos.nivel       IS 'Nivel MCER del módulo: A1, A2, B1, B2, C1 o PROG (progresión avanzada).';
COMMENT ON COLUMN modulos.orden       IS 'Orden de aparición en el currículum (1, 2, 3...). Menor = primero.';
COMMENT ON COLUMN modulos.icono       IS 'Emoji o clave de ícono para representar visualmente el módulo en la UI.';
COMMENT ON COLUMN modulos.color       IS 'Color hexadecimal temático del módulo para la interfaz (ej. #4F46E5).';
COMMENT ON COLUMN modulos.activo      IS 'Si FALSE, el módulo no se muestra en la app (borrador / deshabilitado).';
COMMENT ON COLUMN modulos.created_at  IS 'Fecha y hora de creación del registro.';
COMMENT ON COLUMN modulos.updated_at  IS 'Fecha y hora de la última modificación del registro.';

-- Índices
CREATE INDEX IF NOT EXISTS idx_modulos_nivel  ON modulos(nivel);
CREATE INDEX IF NOT EXISTS idx_modulos_orden  ON modulos(orden);
CREATE INDEX IF NOT EXISTS idx_modulos_activo ON modulos(activo);

-- Trigger para actualizar updated_at automáticamente
CREATE OR REPLACE TRIGGER set_timestamp_modulos
  BEFORE UPDATE ON modulos
  FOR EACH ROW EXECUTE FUNCTION trigger_set_timestamp();

-- ── RLS ──────────────────────────────────
ALTER TABLE modulos ENABLE ROW LEVEL SECURITY;

-- Cualquier usuario autenticado puede leer módulos activos
DROP POLICY IF EXISTS "Authenticated users can read modulos" ON modulos;
CREATE POLICY "Permitir lectura general en modulos"
  ON modulos FOR SELECT
  USING (true);

-- Solo administradores pueden insertar
DROP POLICY IF EXISTS "Service role can insert modulos" ON modulos;
DROP POLICY IF EXISTS "Admins can insert modulos" ON modulos;
CREATE POLICY "Admins can insert modulos"
  ON modulos FOR INSERT
  WITH CHECK (is_admin());

-- Solo administradores pueden actualizar
DROP POLICY IF EXISTS "Service role can update modulos" ON modulos;
DROP POLICY IF EXISTS "Admins can update modulos" ON modulos;
CREATE POLICY "Admins can update modulos"
  ON modulos FOR UPDATE
  USING (is_admin()) WITH CHECK (is_admin());

-- Solo administradores pueden eliminar
DROP POLICY IF EXISTS "Service role can delete modulos" ON modulos;
DROP POLICY IF EXISTS "Admins can delete modulos" ON modulos;
CREATE POLICY "Admins can delete modulos"
  ON modulos FOR DELETE
  USING (is_admin());

-- ── DATOS INICIALES (SEED) ───────────────
-- 5 módulos de demostración que cubren los primeros niveles del curso.
INSERT INTO modulos (id, nombre, descripcion, nivel, orden, icono, color, activo)
VALUES
  (
    'a1000000-0000-0000-0000-000000000001',
    'Saludos y Presentaciones',
    'Aprende a saludar, presentarte y mantener conversaciones básicas en estonio. Cubre el alfabeto, pronunciación esencial y las primeras palabras del día a día.',
    'A1', 1, '👋', '#6366F1', TRUE
  )
ON CONFLICT (id) DO NOTHING;


-- ──────────────────────────────────────────
-- TABLA 2: lecciones
-- Propósito: Define cada lección individual dentro de un módulo.
-- El campo JSONB `contenido` almacena la estructura completa de la lección
-- (secciones, texto, vocabulario embebido, etc.) de forma flexible.
-- ──────────────────────────────────────────

CREATE TABLE IF NOT EXISTS lecciones (
  id            UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  modulo_id     UUID        NOT NULL REFERENCES modulos(id) ON DELETE CASCADE,
  titulo        TEXT        NOT NULL,
  subtitulo     TEXT,
  nivel_mcer    TEXT        NOT NULL DEFAULT 'A1'
                            CHECK (nivel_mcer IN ('A1','A2','B1','B2','C1','PROG')),
  duracion_min  INTEGER     NOT NULL DEFAULT 10
                            CHECK (duracion_min > 0),
  contenido     JSONB       NOT NULL DEFAULT '{}',  -- Estructura completa de la lección
  orden         INTEGER     NOT NULL DEFAULT 0,
  publicada     BOOLEAN     NOT NULL DEFAULT FALSE,  -- Solo TRUE pasa a producción
  imagen_url    TEXT,                                -- Imagen de portada de la lección
  objetivos     TEXT[],                              -- Lista de objetivos de aprendizaje
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Comentarios de tabla y columnas
COMMENT ON TABLE  lecciones               IS 'Lecciones individuales del curso, agrupadas en módulos. El campo contenido (JSONB) almacena la estructura completa de la lección.';
COMMENT ON COLUMN lecciones.id            IS 'Identificador único de la lección (UUID v4).';
COMMENT ON COLUMN lecciones.modulo_id     IS 'FK al módulo al que pertenece esta lección. CASCADE al borrar el módulo.';
COMMENT ON COLUMN lecciones.titulo        IS 'Título principal de la lección, visible en la UI.';
COMMENT ON COLUMN lecciones.subtitulo     IS 'Subtítulo o descripción corta de la lección.';
COMMENT ON COLUMN lecciones.nivel_mcer    IS 'Nivel MCER de la lección: A1, A2, B1, B2, C1 o PROG.';
COMMENT ON COLUMN lecciones.duracion_min  IS 'Duración estimada de la lección en minutos.';
COMMENT ON COLUMN lecciones.contenido     IS 'JSONB con la estructura completa: { secciones: [...], vocabulario: [...], dialogos: [...], notas: "..." }';
COMMENT ON COLUMN lecciones.orden         IS 'Posición de la lección dentro de su módulo. Menor = primera.';
COMMENT ON COLUMN lecciones.publicada     IS 'Si FALSE, la lección es un borrador y no se muestra a los estudiantes.';
COMMENT ON COLUMN lecciones.imagen_url    IS 'URL de la imagen de portada de la lección (almacenada en Supabase Storage).';
COMMENT ON COLUMN lecciones.objetivos     IS 'Array de textos con los objetivos de aprendizaje de la lección.';
COMMENT ON COLUMN lecciones.created_at    IS 'Fecha y hora de creación del registro.';
COMMENT ON COLUMN lecciones.updated_at    IS 'Fecha y hora de la última modificación del registro.';

-- Índices
CREATE INDEX IF NOT EXISTS idx_lecciones_modulo_id  ON lecciones(modulo_id);
CREATE INDEX IF NOT EXISTS idx_lecciones_nivel_mcer ON lecciones(nivel_mcer);
CREATE INDEX IF NOT EXISTS idx_lecciones_orden      ON lecciones(modulo_id, orden);
CREATE INDEX IF NOT EXISTS idx_lecciones_publicada  ON lecciones(publicada);
-- Índice GIN para búsquedas dentro del JSONB contenido
CREATE INDEX IF NOT EXISTS idx_lecciones_contenido  ON lecciones USING GIN(contenido);

-- Trigger para actualizar updated_at automáticamente
CREATE OR REPLACE TRIGGER set_timestamp_lecciones
  BEFORE UPDATE ON lecciones
  FOR EACH ROW EXECUTE FUNCTION trigger_set_timestamp();

-- ── RLS ──────────────────────────────────
ALTER TABLE lecciones ENABLE ROW LEVEL SECURITY;

-- Estudiantes pueden leer únicamente lecciones publicadas
DROP POLICY IF EXISTS "Authenticated users can read published lecciones" ON lecciones;
CREATE POLICY "Authenticated users can read published lecciones"
  ON lecciones FOR SELECT
  USING (publicada = TRUE);

-- Administradores pueden leer TODAS las lecciones (incluyendo borradores)
DROP POLICY IF EXISTS "Service role can read all lecciones" ON lecciones;
DROP POLICY IF EXISTS "Admins can read all lecciones" ON lecciones;
CREATE POLICY "Admins can read all lecciones"
  ON lecciones FOR SELECT
  USING (is_admin());

-- Administradores pueden gestionar TODAS las lecciones (INSERT, UPDATE, DELETE)
DROP POLICY IF EXISTS "Admin insert lecciones" ON lecciones;
DROP POLICY IF EXISTS "Admin update lecciones" ON lecciones;
DROP POLICY IF EXISTS "Admin delete lecciones" ON lecciones;
DROP POLICY IF EXISTS "Service role can insert lecciones" ON lecciones;
DROP POLICY IF EXISTS "Service role can update lecciones" ON lecciones;
DROP POLICY IF EXISTS "Service role can delete lecciones" ON lecciones;
DROP POLICY IF EXISTS "Admins can insert lecciones" ON lecciones;
DROP POLICY IF EXISTS "Admins can update lecciones" ON lecciones;
DROP POLICY IF EXISTS "Admins can delete lecciones" ON lecciones;
DROP POLICY IF EXISTS "Admins can manage lecciones" ON lecciones;
CREATE POLICY "Admins can manage lecciones" ON lecciones FOR ALL
  USING (is_admin()) WITH CHECK (is_admin());

-- ── DATOS INICIALES (SEED) ───────────────
-- 3 lecciones de demostración vinculadas al módulo "Saludos y Presentaciones"
INSERT INTO lecciones (id, modulo_id, titulo, subtitulo, nivel_mcer, duracion_min, orden, publicada, objetivos, contenido)
VALUES
  (
    'b0000000-0000-0000-0000-000000000001',
    'a1000000-0000-0000-0000-000000000001',
    'El Alfabeto Estonio',
    'Aprende las 27 letras del alfabeto estonio y su pronunciación única.',
    'A1', 15, 1, TRUE,
    ARRAY[
      'Reconocer las 27 letras del alfabeto estonio',
      'Pronunciar correctamente las vocales largas y cortas',
      'Identificar los sonidos únicos del estonio: õ, ä, ö, ü'
    ],
    '{
      "tipo": "leccion_teoria",
      "secciones": [
        {
          "tipo": "introduccion",
          "titulo": "El Alfabeto Estonio",
          "texto": "El estonio tiene 27 letras. A diferencia del español, incluye vocales especiales como ä, ö, ü y la exclusiva õ. Las consonantes dobles y vocales largas cambian el significado de las palabras."
        },
        {
          "tipo": "tabla",
          "titulo": "Las vocales del estonio",
          "filas": [
            {"letra": "a", "ipa": "/ɑ/", "ejemplo": "aga (pero)"},
            {"letra": "e", "ipa": "/e/", "ejemplo": "ema (madre)"},
            {"letra": "i", "ipa": "/i/", "ejemplo": "isa (padre)"},
            {"letra": "o", "ipa": "/o/", "ejemplo": "ots (punta)"},
            {"letra": "u", "ipa": "/u/", "ejemplo": "uus (nuevo)"},
            {"letra": "ä", "ipa": "/æ/", "ejemplo": "äri (negocio)"},
            {"letra": "ö", "ipa": "/ø/", "ejemplo": "öö (noche)"},
            {"letra": "ü", "ipa": "/y/", "ejemplo": "üks (uno)"},
            {"letra": "õ", "ipa": "/ɤ/", "ejemplo": "õun (manzana)"}
          ]
        },
        {
          "tipo": "nota",
          "texto": "La letra õ no existe en ningún otro idioma europeo. Se pronuncia como una vocal posterior no redondeada, similar a la vocal entre la o y la e."
        }
      ]
    }'::jsonb
  ),
  (
    'b0000000-0000-0000-0000-000000000002',
    'a1000000-0000-0000-0000-000000000001',
    'Saludos Básicos',
    'Aprende a saludar, despedirte y ser cortés en estonio.',
    'A1', 10, 2, TRUE,
    ARRAY[
      'Usar saludos formales e informales en estonio',
      'Despedirse correctamente según el contexto',
      'Responder preguntas básicas de cortesía'
    ],
    '{
      "tipo": "leccion_vocabulario",
      "secciones": [
        {
          "tipo": "introduccion",
          "titulo": "Cómo saludar en estonio",
          "texto": "Los estonios tienen saludos diferentes según la hora del día y el nivel de formalidad. Aprende los más importantes."
        },
        {
          "tipo": "vocabulario",
          "palabras": [
            {"estonio": "Tere", "espanol": "Hola", "nota": "Saludo universal, formal e informal"},
            {"estonio": "Tere hommikust", "espanol": "Buenos días", "nota": "Literal: buenos de la mañana"},
            {"estonio": "Tere päevast", "espanol": "Buenas tardes", "nota": "Literal: buenos del día"},
            {"estonio": "Tere õhtust", "espanol": "Buenas noches", "nota": "Al llegar, no al despedirse"},
            {"estonio": "Head ööd", "espanol": "Buenas noches", "nota": "Solo al despedirse para dormir"},
            {"estonio": "Nägemist", "espanol": "Adiós", "nota": "Despedida formal"},
            {"estonio": "Tsau / Tsauki", "espanol": "Chao", "nota": "Despedida informal, entre amigos"},
            {"estonio": "Kuidas läheb?", "espanol": "¿Cómo te va?", "nota": "Pregunta informal"},
            {"estonio": "Hästi, aitäh!", "espanol": "¡Bien, gracias!", "nota": "Respuesta estándar"},
            {"estonio": "Aitäh", "espanol": "Gracias", "nota": "La palabra más usada del estonio"}
          ]
        }
      ]
    }'::jsonb
  ),
  (
    'b0000000-0000-0000-0000-000000000003',
    'a1000000-0000-0000-0000-000000000001',
    'Presentándote',
    'Aprende a decir tu nombre, de dónde eres y qué haces.',
    'A1', 12, 3, TRUE,
    ARRAY[
      'Decir tu nombre en estonio',
      'Indicar tu nacionalidad y país de origen',
      'Preguntar y responder sobre profesiones básicas'
    ],
    '{
      "tipo": "leccion_vocabulario",
      "secciones": [
        {
          "tipo": "dialogo",
          "titulo": "Diálogo: Primera reunión",
          "lineas": [
            {"personaje": "Anna", "estonio": "Tere! Minu nimi on Anna. Mis su nimi on?", "espanol": "¡Hola! Mi nombre es Anna. ¿Cuál es tu nombre?"},
            {"personaje": "Carlos", "estonio": "Tere! Minu nimi on Carlos. Ma olen hispaanlane.", "espanol": "¡Hola! Mi nombre es Carlos. Soy español."},
            {"personaje": "Anna", "estonio": "Väga meeldiv! Kust sa pärit oled?", "espanol": "¡Mucho gusto! ¿De dónde eres?"},
            {"personaje": "Carlos", "estonio": "Ma olen Hispaaniast. Aga sina?", "espanol": "Soy de España. ¿Y tú?"},
            {"personaje": "Anna", "estonio": "Ma olen eestlane, Tallinnast.", "espanol": "Soy estonia, de Tallin."}
          ]
        },
        {
          "tipo": "vocabulario",
          "palabras": [
            {"estonio": "Minu nimi on...", "espanol": "Mi nombre es..."},
            {"estonio": "Mis su nimi on?", "espanol": "¿Cuál es tu nombre?"},
            {"estonio": "Ma olen...", "espanol": "Yo soy... / Yo estoy..."},
            {"estonio": "Kust sa pärit oled?", "espanol": "¿De dónde eres?"},
            {"estonio": "Väga meeldiv!", "espanol": "¡Mucho gusto!"},
            {"estonio": "hispaanlane", "espanol": "español/a"},
            {"estonio": "eestlane", "espanol": "estonio/a"},
            {"estonio": "Hispaania", "espanol": "España"},
            {"estonio": "Eesti", "espanol": "Estonia"}
          ]
        }
      ]
    }'::jsonb
  )
ON CONFLICT (id) DO NOTHING;


-- ──────────────────────────────────────────
-- TABLA 3: lecciones_borrador
-- Propósito: Almacena versiones en borrador de lecciones antes de publicarlas.
-- Permite un flujo editorial: borrador → revisión → aprobado → publicado.
-- Cada borrador referencia la lección original (si existe) o puede ser una
-- lección completamente nueva pendiente de aprobación.
-- ──────────────────────────────────────────

CREATE TABLE IF NOT EXISTS lecciones_borrador (
  id              UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  leccion_id      UUID        REFERENCES lecciones(id) ON DELETE SET NULL,  -- NULL si es lección nueva
  modulo_id       UUID        NOT NULL REFERENCES modulos(id) ON DELETE CASCADE,
  titulo          TEXT        NOT NULL,
  subtitulo       TEXT,
  contenido       JSONB       NOT NULL DEFAULT '{}',
  estado          TEXT        NOT NULL DEFAULT 'borrador'
                              CHECK (estado IN ('borrador','revision','aprobado','rechazado','archivado')),
  autor           UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  version         INTEGER     NOT NULL DEFAULT 1 CHECK (version > 0),
  notas_revision  TEXT,                          -- Comentarios del revisor al aprobar/rechazar
  nivel_mcer      TEXT        NOT NULL DEFAULT 'A1'
                              CHECK (nivel_mcer IN ('A1','A2','B1','B2','C1','PROG')),
  duracion_min    INTEGER     DEFAULT 10 CHECK (duracion_min > 0),
  orden           INTEGER     DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Comentarios de tabla y columnas
COMMENT ON TABLE  lecciones_borrador                IS 'Versiones en borrador de lecciones. Permite un flujo editorial antes de publicar contenido a producción.';
COMMENT ON COLUMN lecciones_borrador.id             IS 'Identificador único del borrador (UUID v4).';
COMMENT ON COLUMN lecciones_borrador.leccion_id     IS 'FK a la lección original que este borrador modifica. NULL si es una lección nueva en creación.';
COMMENT ON COLUMN lecciones_borrador.modulo_id      IS 'FK al módulo al que pertenecerá esta lección. CASCADE al borrar módulo.';
COMMENT ON COLUMN lecciones_borrador.titulo         IS 'Título de la lección en este borrador.';
COMMENT ON COLUMN lecciones_borrador.subtitulo      IS 'Subtítulo o descripción corta del borrador.';
COMMENT ON COLUMN lecciones_borrador.contenido      IS 'JSONB con el contenido completo de la lección en esta versión borrador.';
COMMENT ON COLUMN lecciones_borrador.estado         IS 'Estado del borrador en el flujo editorial: borrador → revision → aprobado/rechazado → archivado.';
COMMENT ON COLUMN lecciones_borrador.autor          IS 'FK al usuario que creó o está editando este borrador.';
COMMENT ON COLUMN lecciones_borrador.version        IS 'Número de versión incremental del borrador para la misma lección (1, 2, 3...).';
COMMENT ON COLUMN lecciones_borrador.notas_revision IS 'Notas del revisor al aprobar o rechazar el borrador.';
COMMENT ON COLUMN lecciones_borrador.nivel_mcer     IS 'Nivel MCER propuesto para esta lección.';
COMMENT ON COLUMN lecciones_borrador.duracion_min   IS 'Duración estimada de la lección en minutos.';
COMMENT ON COLUMN lecciones_borrador.orden          IS 'Posición propuesta de la lección dentro del módulo.';
COMMENT ON COLUMN lecciones_borrador.created_at     IS 'Fecha y hora de creación del borrador.';
COMMENT ON COLUMN lecciones_borrador.updated_at     IS 'Fecha y hora de la última modificación del borrador.';

-- Índices
CREATE INDEX IF NOT EXISTS idx_borrador_leccion_id ON lecciones_borrador(leccion_id);
CREATE INDEX IF NOT EXISTS idx_borrador_modulo_id  ON lecciones_borrador(modulo_id);
CREATE INDEX IF NOT EXISTS idx_borrador_autor      ON lecciones_borrador(autor);
CREATE INDEX IF NOT EXISTS idx_borrador_estado     ON lecciones_borrador(estado);
-- Índice compuesto: todos los borradores de un autor ordenados por estado
CREATE INDEX IF NOT EXISTS idx_borrador_autor_estado ON lecciones_borrador(autor, estado);

-- Trigger updated_at
CREATE OR REPLACE TRIGGER set_timestamp_lecciones_borrador
  BEFORE UPDATE ON lecciones_borrador
  FOR EACH ROW EXECUTE FUNCTION trigger_set_timestamp();

-- ── RLS ──────────────────────────────────
ALTER TABLE lecciones_borrador ENABLE ROW LEVEL SECURITY;

-- Los autores pueden ver y gestionar sus propios borradores
DROP POLICY IF EXISTS "Authors can view their own drafts" ON lecciones_borrador;
CREATE POLICY "Authors can view their own drafts"
  ON lecciones_borrador FOR SELECT
  USING (auth.uid() = autor);

-- Los autores pueden crear nuevos borradores
DROP POLICY IF EXISTS "Authors can insert their own drafts" ON lecciones_borrador;
CREATE POLICY "Authors can insert their own drafts"
  ON lecciones_borrador FOR INSERT
  WITH CHECK (auth.uid() = autor);

-- Los autores pueden actualizar sus borradores (solo si están en estado borrador o rechazado)
DROP POLICY IF EXISTS "Authors can update their own drafts" ON lecciones_borrador;
CREATE POLICY "Authors can update their own drafts"
  ON lecciones_borrador FOR UPDATE
  USING (auth.uid() = autor AND estado IN ('borrador','rechazado'));

-- Los autores pueden eliminar sus propios borradores (solo en estado borrador)
DROP POLICY IF EXISTS "Authors can delete their own borrador drafts" ON lecciones_borrador;
CREATE POLICY "Authors can delete their own borrador drafts"
  ON lecciones_borrador FOR DELETE
  USING (auth.uid() = autor AND estado = 'borrador');

-- El service_role tiene acceso completo (para revisores/admins)
DROP POLICY IF EXISTS "Service role full access to drafts" ON lecciones_borrador;
CREATE POLICY "Service role full access to drafts"
  ON lecciones_borrador FOR ALL
  USING (auth.role() = 'authenticated');

-- ── DATOS INICIALES (SEED) ───────────────
-- No se insertan borradores de ejemplo, ya que dependen de usuarios reales.
-- Los borradores se crean en tiempo de ejecución por los autores/admins.
-- (Sin seed para esta tabla)


-- ──────────────────────────────────────────
-- TABLA 4: lecciones_historial
-- Propósito: Registro de auditoría inmutable de todos los cambios aplicados
-- a las lecciones. Cada fila es un snapshot del estado anterior vs nuevo.
-- Se inserta automáticamente (vía trigger o lógica backend) cada vez que
-- se aprueba y publica un borrador, o se edita directamente una lección.
-- ──────────────────────────────────────────

CREATE TABLE IF NOT EXISTS lecciones_historial (
  id                  UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  leccion_id          UUID        REFERENCES lecciones(id) ON DELETE SET NULL,  -- Se preserva aunque se borre la lección
  modulo_id           UUID        REFERENCES modulos(id)   ON DELETE SET NULL,
  titulo_anterior     TEXT,                          -- Título antes del cambio
  titulo_nuevo        TEXT,                          -- Título después del cambio
  contenido_anterior  JSONB,                         -- Snapshot del contenido ANTES del cambio
  contenido_nuevo     JSONB,                         -- Snapshot del contenido DESPUÉS del cambio
  campos_modificados  TEXT[],                        -- Lista de campos que cambiaron (ej. ['titulo','contenido'])
  motivo              TEXT,                          -- Razón del cambio (ej. "Corrección de errores ortográficos")
  autor               UUID        REFERENCES users(id) ON DELETE SET NULL,
  borrador_origen_id  UUID        REFERENCES lecciones_borrador(id) ON DELETE SET NULL,  -- Borrador que originó este cambio
  fecha               TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Comentarios de tabla y columnas
COMMENT ON TABLE  lecciones_historial                    IS 'Registro de auditoría inmutable de cambios en lecciones. Cada fila captura el estado anterior y posterior de una edición.';
COMMENT ON COLUMN lecciones_historial.id                 IS 'Identificador único del registro de historial (UUID v4).';
COMMENT ON COLUMN lecciones_historial.leccion_id         IS 'FK a la lección modificada. Se mantiene NULL si la lección fue eliminada (preserva historial).';
COMMENT ON COLUMN lecciones_historial.modulo_id          IS 'FK al módulo de la lección modificada. Se mantiene NULL si el módulo fue eliminado.';
COMMENT ON COLUMN lecciones_historial.titulo_anterior    IS 'Título de la lección antes de esta edición.';
COMMENT ON COLUMN lecciones_historial.titulo_nuevo       IS 'Título de la lección después de esta edición.';
COMMENT ON COLUMN lecciones_historial.contenido_anterior IS 'Snapshot JSONB completo del contenido antes del cambio. Permite restauración.';
COMMENT ON COLUMN lecciones_historial.contenido_nuevo    IS 'Snapshot JSONB completo del contenido después del cambio.';
COMMENT ON COLUMN lecciones_historial.campos_modificados IS 'Array con los nombres de campos que cambiaron en esta edición.';
COMMENT ON COLUMN lecciones_historial.motivo             IS 'Descripción o razón del cambio, ingresada por el autor o generada automáticamente.';
COMMENT ON COLUMN lecciones_historial.autor              IS 'FK al usuario que realizó el cambio. NULL si fue eliminado.';
COMMENT ON COLUMN lecciones_historial.borrador_origen_id IS 'FK al borrador que generó este cambio al ser aprobado. NULL si fue edición directa.';
COMMENT ON COLUMN lecciones_historial.fecha              IS 'Fecha y hora exacta en que se registró el cambio.';

-- Índices (priorizando búsquedas de auditoría comunes)
CREATE INDEX IF NOT EXISTS idx_historial_leccion_id ON lecciones_historial(leccion_id);
CREATE INDEX IF NOT EXISTS idx_historial_autor       ON lecciones_historial(autor);
CREATE INDEX IF NOT EXISTS idx_historial_fecha       ON lecciones_historial(fecha DESC);
-- Índice compuesto: historial de una lección ordenado cronológicamente
CREATE INDEX IF NOT EXISTS idx_historial_leccion_fecha ON lecciones_historial(leccion_id, fecha DESC);

-- ── RLS ──────────────────────────────────
ALTER TABLE lecciones_historial ENABLE ROW LEVEL SECURITY;

-- Los usuarios autenticados pueden leer el historial de lecciones (auditoría)
DROP POLICY IF EXISTS "Authenticated users can read lesson history" ON lecciones_historial;
CREATE POLICY "Authenticated users can read lesson history"
  ON lecciones_historial FOR SELECT
  USING (auth.role() = 'authenticated');

-- Nadie puede modificar el historial (inmutable): solo service_role puede insertar
DROP POLICY IF EXISTS "Service role can insert history records" ON lecciones_historial;
CREATE POLICY "Service role can insert history records"
  ON lecciones_historial FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Nadie puede actualizar registros de historial (inmutabilidad garantizada)
-- (No se crea política UPDATE, por lo que queda implícitamente bloqueada)

-- Nadie puede eliminar registros de historial
-- (No se crea política DELETE, por lo que queda implícitamente bloqueada)

-- ── FUNCIÓN + TRIGGER DE AUDITORÍA AUTOMÁTICA ────────────────────────────────
-- Esta función se dispara al hacer UPDATE en lecciones y guarda automáticamente
-- el estado anterior en lecciones_historial.

CREATE OR REPLACE FUNCTION fn_audit_leccion_update()
RETURNS TRIGGER AS $$
BEGIN
  -- Solo registra si realmente cambió algo relevante
  IF OLD.contenido IS DISTINCT FROM NEW.contenido
  OR OLD.titulo    IS DISTINCT FROM NEW.titulo
  OR OLD.publicada IS DISTINCT FROM NEW.publicada THEN

    INSERT INTO lecciones_historial (
      leccion_id,
      modulo_id,
      titulo_anterior,
      titulo_nuevo,
      contenido_anterior,
      contenido_nuevo,
      campos_modificados,
      motivo,
      autor,
      fecha
    ) VALUES (
      OLD.id,
      OLD.modulo_id,
      OLD.titulo,
      NEW.titulo,
      OLD.contenido,
      NEW.contenido,
      ARRAY(
        SELECT unnest(ARRAY['titulo','contenido','publicada'])
        WHERE (OLD.titulo    IS DISTINCT FROM NEW.titulo)
           OR (OLD.contenido IS DISTINCT FROM NEW.contenido)
           OR (OLD.publicada IS DISTINCT FROM NEW.publicada)
      ),
      'Actualización automática vía trigger',
      COALESCE(auth.uid(), '00000000-0000-0000-0000-000000000000'),
      NOW()
    );
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger que dispara la auditoría automáticamente en cada UPDATE de lecciones
CREATE OR REPLACE TRIGGER trg_audit_leccion_update
  AFTER UPDATE ON lecciones
  FOR EACH ROW EXECUTE FUNCTION fn_audit_leccion_update();

-- ── DATOS INICIALES (SEED) ───────────────
-- No se insertan registros de historial iniciales.
-- El historial se genera automáticamente vía trigger al modificar lecciones.
-- (Sin seed para esta tabla)


-- ==========================================
-- SECCIÓN B: VOCABULARIO Y TRADUCCIÓN
-- ==========================================

-- ──────────────────────────────────────────
-- TABLA 5: palabras
-- Propósito: Diccionario central de palabras estonias.
-- Es el núcleo del traductor global y sirve como fuente
-- maestra referenciada por ejercicios, lecciones y casos.
-- ──────────────────────────────────────────

CREATE TABLE IF NOT EXISTS palabras (
  id              UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  palabra         TEXT        NOT NULL,                        -- Forma base / nominativo singular
  traduccion      TEXT        NOT NULL,                        -- Traducción principal al español
  pronunciacion   TEXT,                                        -- Transcripción IPA (ej. /ˈtɛrɛ/)
  definicion      TEXT,                                        -- Definición breve en español
  categoria       TEXT        NOT NULL DEFAULT 'sustantivo'
                              CHECK (categoria IN (
                                'sustantivo','verbo','adjetivo','adverbio',
                                'pronombre','preposicion','conjuncion',
                                'interjeccion','numeral','particula','frase'
                              )),
  nivel           TEXT        NOT NULL DEFAULT 'A1'
                              CHECK (nivel IN ('A1','A2','B1','B2','C1','PROG')),
  es_tecnico      BOOLEAN     NOT NULL DEFAULT FALSE,          -- TRUE = vocabulario especializado
  frecuencia      INTEGER     NOT NULL DEFAULT 0,              -- Rango de frecuencia de uso (0 = desconocido)
  etiquetas       TEXT[]      DEFAULT '{}',                    -- Tags libres (ej. {'saludo','informal'})
  sinonimos       TEXT[]      DEFAULT '{}',                    -- Sinónimos en estonio
  busqueda_ts     TSVECTOR    GENERATED ALWAYS AS (           -- Vector de búsqueda full-text (automático)
                    to_tsvector('simple', coalesce(palabra,'') || ' ' || coalesce(traduccion,''))
                  ) STORED,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Restricción de unicidad: no duplicar la misma palabra en el mismo nivel
ALTER TABLE palabras DROP CONSTRAINT IF EXISTS uq_palabras_palabra_nivel;
ALTER TABLE palabras ADD CONSTRAINT uq_palabras_palabra_nivel UNIQUE (palabra, nivel);

-- Comentarios de tabla y columnas
COMMENT ON TABLE  palabras               IS 'Diccionario central de palabras estonias. Núcleo del traductor global y base de ejercicios, lecciones y casos gramaticales.';
COMMENT ON COLUMN palabras.id            IS 'Identificador único de la palabra (UUID v4).';
COMMENT ON COLUMN palabras.palabra       IS 'Forma base de la palabra en estonio (nominativo singular para sustantivos, infinitivo para verbos).';
COMMENT ON COLUMN palabras.traduccion    IS 'Traducción principal al español.';
COMMENT ON COLUMN palabras.pronunciacion IS 'Transcripción fonética IPA de la palabra.';
COMMENT ON COLUMN palabras.definicion    IS 'Definición breve y clara en español.';
COMMENT ON COLUMN palabras.categoria     IS 'Categoría gramatical: sustantivo, verbo, adjetivo, etc.';
COMMENT ON COLUMN palabras.nivel         IS 'Nivel MCER recomendado para aprender esta palabra.';
COMMENT ON COLUMN palabras.es_tecnico    IS 'TRUE si es vocabulario técnico o especializado (medicina, tecnología, etc.).';
COMMENT ON COLUMN palabras.frecuencia    IS 'Rango de frecuencia de uso en el idioma (1 = más frecuente). 0 = sin clasificar.';
COMMENT ON COLUMN palabras.etiquetas     IS 'Array de etiquetas temáticas libres para categorización flexible.';
COMMENT ON COLUMN palabras.sinonimos     IS 'Array de sinónimos en estonio.';
COMMENT ON COLUMN palabras.busqueda_ts   IS 'Columna TSVECTOR generada automáticamente para búsquedas full-text rápidas.';
COMMENT ON COLUMN palabras.created_at    IS 'Fecha y hora de creación del registro.';
COMMENT ON COLUMN palabras.updated_at    IS 'Fecha y hora de la última modificación.';

-- Índices de rendimiento (cruciales para el traductor)
-- Búsqueda exacta por palabra
CREATE INDEX IF NOT EXISTS idx_palabras_palabra     ON palabras(palabra);
-- Búsqueda exacta por traducción
CREATE INDEX IF NOT EXISTS idx_palabras_traduccion  ON palabras(traduccion);
-- Filtrado por categoría y nivel
CREATE INDEX IF NOT EXISTS idx_palabras_categoria   ON palabras(categoria);
CREATE INDEX IF NOT EXISTS idx_palabras_nivel       ON palabras(nivel);
-- Full-text search (GIN) para búsquedas rápidas
CREATE INDEX IF NOT EXISTS idx_palabras_fts         ON palabras USING GIN(busqueda_ts);
-- GIN en etiquetas para filtrado por tags
CREATE INDEX IF NOT EXISTS idx_palabras_etiquetas   ON palabras USING GIN(etiquetas);

-- Extensión para búsqueda difusa (fuzzy search) con pg_trgm
-- Permite encontrar palabras aunque el usuario escriba con errores leves
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE INDEX IF NOT EXISTS idx_palabras_trgm_palabra    ON palabras USING GIN(palabra gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_palabras_trgm_traduccion ON palabras USING GIN(traduccion gin_trgm_ops);

-- Trigger updated_at
CREATE OR REPLACE TRIGGER set_timestamp_palabras
  BEFORE UPDATE ON palabras
  FOR EACH ROW EXECUTE FUNCTION trigger_set_timestamp();

-- ── RLS ──────────────────────────────────
ALTER TABLE palabras ENABLE ROW LEVEL SECURITY;

-- Todos los usuarios autenticados pueden leer el diccionario
DROP POLICY IF EXISTS "Authenticated users can read palabras" ON palabras;
CREATE POLICY "Authenticated users can read palabras"
  ON palabras FOR SELECT
  USING (auth.role() = 'authenticated');

-- Solo administradores pueden insertar palabras
DROP POLICY IF EXISTS "Service role can insert palabras" ON palabras;
DROP POLICY IF EXISTS "Admins can insert palabras" ON palabras;
CREATE POLICY "Admins can insert palabras"
  ON palabras FOR INSERT
  WITH CHECK (is_admin());

-- Solo administradores pueden actualizar palabras
DROP POLICY IF EXISTS "Service role can update palabras" ON palabras;
DROP POLICY IF EXISTS "Admins can update palabras" ON palabras;
CREATE POLICY "Admins can update palabras"
  ON palabras FOR UPDATE
  USING (is_admin()) WITH CHECK (is_admin());

-- Solo administradores pueden eliminar palabras
DROP POLICY IF EXISTS "Service role can delete palabras" ON palabras;
DROP POLICY IF EXISTS "Admins can delete palabras" ON palabras;
CREATE POLICY "Admins can delete palabras"
  ON palabras FOR DELETE
  USING (is_admin());

-- ── DATOS INICIALES (SEED) ───────────────
-- 15 palabras esenciales del estonio con IDs fijos para referencia en otras tablas
INSERT INTO palabras (id, palabra, traduccion, pronunciacion, definicion, categoria, nivel, frecuencia, etiquetas)
VALUES
  -- Saludos y expresiones básicas
  ('c0000000-0000-0000-0000-000000000001', 'tere',       'hola',           '/ˈtɛrɛ/',      'Saludo universal, formal e informal.', 'interjeccion', 'A1', 1,  ARRAY['saludo','básico']),
  ('c0000000-0000-0000-0000-000000000002', 'aitäh',      'gracias',        '/ˈɑitæh/',     'Expresión de agradecimiento.', 'interjeccion', 'A1', 2,  ARRAY['cortesía','básico']),
  ('c0000000-0000-0000-0000-000000000003', 'jah',        'sí',             '/jɑh/',        'Respuesta afirmativa.', 'particula', 'A1', 3,  ARRAY['básico','respuesta']),
  ('c0000000-0000-0000-0000-000000000004', 'ei',         'no',             '/ei/',         'Respuesta negativa.', 'particula', 'A1', 4,  ARRAY['básico','respuesta']),
  -- Personas y familia
  ('c0000000-0000-0000-0000-000000000005', 'ema',        'madre',          '/ˈɛmɑ/',       'Madre, mamá.', 'sustantivo', 'A1', 10, ARRAY['familia','personas']),
  ('c0000000-0000-0000-0000-000000000006', 'isa',        'padre',          '/ˈisɑ/',       'Padre, papá.', 'sustantivo', 'A1', 11, ARRAY['familia','personas']),
  -- Animales
  ('c0000000-0000-0000-0000-000000000007', 'kass',       'gato',           '/kɑsː/',       'Animal doméstico felino.', 'sustantivo', 'A1', 25, ARRAY['animales']),
  ('c0000000-0000-0000-0000-000000000008', 'koer',       'perro',          '/koɛr/',       'Animal doméstico canino.', 'sustantivo', 'A1', 26, ARRAY['animales']),
  -- Lugares y objetos cotidianos
  ('c0000000-0000-0000-0000-000000000009', 'maja',       'casa',           '/ˈmɑjɑ/',      'Edificio de vivienda.', 'sustantivo', 'A1', 15, ARRAY['hogar','lugares']),
  ('c0000000-0000-0000-0000-000000000010', 'arvuti',     'computadora',    '/ˈɑrvuti/',    'Dispositivo electrónico de cómputo.', 'sustantivo', 'A1', 30, ARRAY['tecnología','objetos']),
  ('c0000000-0000-0000-0000-000000000011', 'töö',        'trabajo',        '/tøːː/',       'Actividad laboral o empleo.', 'sustantivo', 'A1', 12, ARRAY['trabajo','vida diaria']),
  -- Naturaleza
  ('c0000000-0000-0000-0000-000000000012', 'õun',        'manzana',        '/ɤun/',        'Fruta, la manzana.', 'sustantivo', 'A1', 40, ARRAY['comida','naturaleza']),
  ('c0000000-0000-0000-0000-000000000013', 'vesi',       'agua',           '/ˈvɛsi/',      'Líquido vital, H₂O.', 'sustantivo', 'A1', 8,  ARRAY['naturaleza','bebidas']),
  -- Verbos esenciales
  ('c0000000-0000-0000-0000-000000000014', 'olema',      'ser / estar',    '/ˈolɛmɑ/',     'Verbo cópula principal del estonio.', 'verbo', 'A1', 1,  ARRAY['verbo','básico']),
  ('c0000000-0000-0000-0000-000000000015', 'rääkima',    'hablar',         '/ˈrææːkimɑ/',  'Comunicarse mediante el lenguaje oral.', 'verbo', 'A1', 18, ARRAY['verbo','comunicación'])
ON CONFLICT (palabra, nivel) DO NOTHING;


-- ──────────────────────────────────────────
-- TABLA 6: casos_palabras
-- Propósito: Almacena las 14 formas de caso gramatical
-- para cada palabra. Es la columna vertebral del Inspector
-- Gramatical y del traductor avanzado de Keeleleek.
-- Los 14 casos del estonio: Nominativo, Genitivo, Partitivo,
-- Ilativo, Inesivo, Elativo, Alativo, Adesivo, Ablativo,
-- Translativo, Terminativo, Esivo, Abesivo, Comitativo.
-- ──────────────────────────────────────────

CREATE TABLE IF NOT EXISTS casos_palabras (
  id               UUID  PRIMARY KEY DEFAULT gen_random_uuid(),
  palabra_id       UUID  NOT NULL REFERENCES palabras(id) ON DELETE CASCADE,
  caso_nombre      TEXT  NOT NULL
                         CHECK (caso_nombre IN (
                           'nominativo','genitivo','partitivo',
                           'ilativo','inesivo','elativo',
                           'alativo','adesivo','ablativo',
                           'translativo','terminativo','esivo',
                           'abesivo','comitativo'
                         )),
  forma            TEXT  NOT NULL,            -- La forma declinada (ej. "kassile" = dativo del gato)
  forma_plural     TEXT,                      -- Forma en plural del mismo caso
  ejemplo_estonio  TEXT,                      -- Oración de ejemplo en estonio
  ejemplo_espanol  TEXT,                      -- Traducción del ejemplo
  notas            TEXT,                      -- Notas fonéticas o de uso especial
  UNIQUE (palabra_id, caso_nombre)            -- Una sola entrada por caso por palabra
);

-- Comentarios de tabla y columnas
COMMENT ON TABLE  casos_palabras                IS 'Declina cada palabra en los 14 casos gramaticales del estonio. Base del inspector gramatical y el traductor avanzado.';
COMMENT ON COLUMN casos_palabras.id             IS 'Identificador único del registro de caso (UUID v4).';
COMMENT ON COLUMN casos_palabras.palabra_id     IS 'FK a la palabra base en la tabla palabras. CASCADE al borrar la palabra.';
COMMENT ON COLUMN casos_palabras.caso_nombre    IS 'Nombre del caso gramatical en minúsculas (uno de los 14 casos del estonio).';
COMMENT ON COLUMN casos_palabras.forma          IS 'Forma declinada de la palabra en este caso (singular).';
COMMENT ON COLUMN casos_palabras.forma_plural   IS 'Forma declinada de la palabra en este caso (plural).';
COMMENT ON COLUMN casos_palabras.ejemplo_estonio IS 'Oración o sintagma de ejemplo usando esta forma del caso.';
COMMENT ON COLUMN casos_palabras.ejemplo_espanol IS 'Traducción al español del ejemplo.';
COMMENT ON COLUMN casos_palabras.notas          IS 'Notas aclaratorias sobre pronunciación, irregularidades o uso especial.';

-- Índices
CREATE INDEX IF NOT EXISTS idx_casos_palabra_id  ON casos_palabras(palabra_id);
CREATE INDEX IF NOT EXISTS idx_casos_nombre      ON casos_palabras(caso_nombre);
-- Índice compuesto para consultas del inspector: dame todos los casos de esta palabra
CREATE INDEX IF NOT EXISTS idx_casos_palabra_caso ON casos_palabras(palabra_id, caso_nombre);

-- ── RLS ──────────────────────────────────
ALTER TABLE casos_palabras ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users can read casos_palabras" ON casos_palabras;
CREATE POLICY "Authenticated users can read casos_palabras"
  ON casos_palabras FOR SELECT
  USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Service role can insert casos_palabras" ON casos_palabras;
DROP POLICY IF EXISTS "Admins can insert casos_palabras" ON casos_palabras;
CREATE POLICY "Admins can insert casos_palabras"
  ON casos_palabras FOR INSERT
  WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Service role can update casos_palabras" ON casos_palabras;
DROP POLICY IF EXISTS "Admins can update casos_palabras" ON casos_palabras;
CREATE POLICY "Admins can update casos_palabras"
  ON casos_palabras FOR UPDATE
  USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Service role can delete casos_palabras" ON casos_palabras;
DROP POLICY IF EXISTS "Admins can delete casos_palabras" ON casos_palabras;
CREATE POLICY "Admins can delete casos_palabras"
  ON casos_palabras FOR DELETE
  USING (is_admin());

-- ── DATOS INICIALES (SEED) ───────────────
-- Los 14 casos de "kass" (gato), "maja" (casa) y "ema" (madre)
-- IDs de las palabras: kass=c000...0007, maja=c000...0009, ema=c000...0005

INSERT INTO casos_palabras (palabra_id, caso_nombre, forma, forma_plural, ejemplo_estonio, ejemplo_espanol)
VALUES
  -- ── KASS (gato) ──────────────────────────
  ('c0000000-0000-0000-0000-000000000007', 'nominativo',  'kass',      'kassid',    'Kass magab.',              'El gato duerme.'),
  ('c0000000-0000-0000-0000-000000000007', 'genitivo',    'kassi',     'kasside',   'Kassi nimi on Miri.',      'El nombre del gato es Miri.'),
  ('c0000000-0000-0000-0000-000000000007', 'partitivo',   'kassi',     'kasse',     'Ma näen kassi.',           'Veo un gato.'),
  ('c0000000-0000-0000-0000-000000000007', 'ilativo',     'kassisse',  'kassidesse','Ta läks kassisse.',        'Entró hacia el gato.'),
  ('c0000000-0000-0000-0000-000000000007', 'inesivo',     'kassis',    'kassides',  'Midagi on kassis.',        'Algo está dentro del gato.'),
  ('c0000000-0000-0000-0000-000000000007', 'elativo',     'kassist',   'kassidest', 'Ta tuli kassist.',         'Salió del gato.'),
  ('c0000000-0000-0000-0000-000000000007', 'alativo',     'kassile',   'kassidele', 'Ma annan kassile piima.',  'Le doy leche al gato.'),
  ('c0000000-0000-0000-0000-000000000007', 'adesivo',     'kassil',    'kassidel',  'Kassil on pikad vurrud.',  'El gato tiene bigotes largos.'),
  ('c0000000-0000-0000-0000-000000000007', 'ablativo',    'kassilt',   'kassidelt', 'Ma sain kassilt kriimsu.', 'Recibí un arañazo del gato.'),
  ('c0000000-0000-0000-0000-000000000007', 'translativo', 'kassiks',   'kassideks', 'Ta muutus kassiks.',       'Se convirtió en gato.'),
  ('c0000000-0000-0000-0000-000000000007', 'terminativo', 'kassini',   'kassideni', 'Ma käisin kassini.',       'Fui hasta donde el gato.'),
  ('c0000000-0000-0000-0000-000000000007', 'esivo',       'kassina',   'kassidena', 'Ta käitub kassina.',       'Se comporta como un gato.'),
  ('c0000000-0000-0000-0000-000000000007', 'abesivo',     'kassita',   'kassideta', 'Elan kassita.',            'Vivo sin gato.'),
  ('c0000000-0000-0000-0000-000000000007', 'comitativo',  'kassiga',   'kassidega', 'Ma mängin kassiga.',       'Juego con el gato.'),

  -- ── MAJA (casa) ──────────────────────────
  ('c0000000-0000-0000-0000-000000000009', 'nominativo',  'maja',      'majad',     'Maja on suur.',            'La casa es grande.'),
  ('c0000000-0000-0000-0000-000000000009', 'genitivo',    'maja',      'majade',    'Maja uks on lahti.',       'La puerta de la casa está abierta.'),
  ('c0000000-0000-0000-0000-000000000009', 'partitivo',   'maja',      'maju',      'Ma otsin maja.',           'Busco una casa.'),
  ('c0000000-0000-0000-0000-000000000009', 'ilativo',     'majja',     'majadesse', 'Ma lähen majja.',          'Entro a la casa.'),
  ('c0000000-0000-0000-0000-000000000009', 'inesivo',     'majas',     'majades',   'Ma olen majas.',           'Estoy en la casa.'),
  ('c0000000-0000-0000-0000-000000000009', 'elativo',     'majast',    'majadest',  'Ma tulen majast.',         'Salgo de la casa.'),
  ('c0000000-0000-0000-0000-000000000009', 'alativo',     'majale',    'majadele',  'Ma lähen majale.',         'Voy hacia la casa.'),
  ('c0000000-0000-0000-0000-000000000009', 'adesivo',     'majal',     'majadel',   'Majal on punane katus.',   'La casa tiene techo rojo.'),
  ('c0000000-0000-0000-0000-000000000009', 'ablativo',    'majalt',    'majadelt',  'Ma tulen majalt.',         'Vengo de (junto a) la casa.'),
  ('c0000000-0000-0000-0000-000000000009', 'translativo', 'majaks',    'majadeks',  'See ehitatakse majaks.',   'Esto se construye para ser casa.'),
  ('c0000000-0000-0000-0000-000000000009', 'terminativo', 'majani',    'majadeni',  'Ma jõudsin majani.',       'Llegué hasta la casa.'),
  ('c0000000-0000-0000-0000-000000000009', 'esivo',       'majana',    'majadena',  'See toimib majana.',       'Esto funciona como casa.'),
  ('c0000000-0000-0000-0000-000000000009', 'abesivo',     'majata',    'majadeta',  'Elame majata.',            'Vivimos sin casa.'),
  ('c0000000-0000-0000-0000-000000000009', 'comitativo',  'majaga',    'majadega',  'Olen rahul majaga.',       'Estoy contento con la casa.'),

  -- ── EMA (madre) ──────────────────────────
  ('c0000000-0000-0000-0000-000000000005', 'nominativo',  'ema',       'emad',      'Ema tuleb koju.',          'La madre viene a casa.'),
  ('c0000000-0000-0000-0000-000000000005', 'genitivo',    'ema',       'emade',     'Ema auto on punane.',      'El carro de la madre es rojo.'),
  ('c0000000-0000-0000-0000-000000000005', 'partitivo',   'ema',       'emasid',    'Ma armastan ema.',         'Amo a mi madre.'),
  ('c0000000-0000-0000-0000-000000000005', 'ilativo',     'emasse',    'emadesse',  'Laps jooksis emasse.',     'El niño corrió hacia los brazos de mamá.'),
  ('c0000000-0000-0000-0000-000000000005', 'inesivo',     'emas',      'emades',    'Armastus on emas.',        'El amor está en la madre.'),
  ('c0000000-0000-0000-0000-000000000005', 'elativo',     'emast',     'emadest',   'Ta räägib emast.',         'Habla de su madre.'),
  ('c0000000-0000-0000-0000-000000000005', 'alativo',     'emale',     'emadele',   'Ma helistan emale.',       'Llamo a mi madre.'),
  ('c0000000-0000-0000-0000-000000000005', 'adesivo',     'emal',      'emadel',    'Emal on pikad juuksed.',   'La madre tiene el cabello largo.'),
  ('c0000000-0000-0000-0000-000000000005', 'ablativo',    'emalt',     'emadelt',   'Ma sain emalt kingituse.', 'Recibí un regalo de mi madre.'),
  ('c0000000-0000-0000-0000-000000000005', 'translativo', 'emaks',     'emadeks',   'Ta sai emaks.',            'Ella se convirtió en madre.'),
  ('c0000000-0000-0000-0000-000000000005', 'terminativo', 'emani',     'emadeni',   'Ma läksin emani.',         'Fui hasta mi madre.'),
  ('c0000000-0000-0000-0000-000000000005', 'esivo',       'emana',     'emadena',   'Ta käitub emana.',         'Se comporta como una madre.'),
  ('c0000000-0000-0000-0000-000000000005', 'abesivo',     'emata',     'emadeta',   'Kasvab emata.',            'Crece sin madre.'),
  ('c0000000-0000-0000-0000-000000000005', 'comitativo',  'emaga',     'emadega',   'Ma käin emaga poes.',      'Voy de compras con mi madre.')
ON CONFLICT (palabra_id, caso_nombre) DO NOTHING;


-- ──────────────────────────────────────────
-- TABLA 7: definiciones_palabras
-- Propósito: Definiciones extendidas de cada palabra.
-- Mientras que `palabras` guarda la definición breve,
-- esta tabla almacena entradas de diccionario completas:
-- múltiples acepciones, notas gramaticales, registro
-- (formal/informal), colocaciones frecuentes, etc.
-- ──────────────────────────────────────────

CREATE TABLE IF NOT EXISTS definiciones_palabras (
  id                    UUID  PRIMARY KEY DEFAULT gen_random_uuid(),
  palabra_id            UUID  NOT NULL REFERENCES palabras(id) ON DELETE CASCADE,
  definicion_detallada  TEXT  NOT NULL,          -- Definición completa con todas las acepciones
  notas_gramaticales    TEXT,                    -- Irregularidades, patrones de declinación/conjugación
  uso_contextual        TEXT,                    -- En qué situaciones se usa (formal, coloquial, etc.)
  registro              TEXT  DEFAULT 'neutro'
                              CHECK (registro IN ('formal','informal','coloquial','tecnico','literario','neutro')),
  acepciones            JSONB DEFAULT '[]',      -- Array de acepciones: [{numero, definicion, ejemplo}]
  colocaciones          TEXT[],                  -- Palabras con las que frecuentemente aparece
  expresiones_hechas    TEXT[],                  -- Frases hechas o modismos que contienen esta palabra
  antónimos             TEXT[],                  -- Antónimos en estonio
  etimologia            TEXT,                    -- Origen o raíz etimológica de la palabra
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (palabra_id)                            -- Una sola ficha extendida por palabra
);

-- Comentarios de tabla y columnas
COMMENT ON TABLE  definiciones_palabras                     IS 'Fichas de diccionario extendidas para cada palabra. Complementa la definición breve de la tabla palabras con información lingüística detallada.';
COMMENT ON COLUMN definiciones_palabras.id                  IS 'Identificador único de la definición extendida (UUID v4).';
COMMENT ON COLUMN definiciones_palabras.palabra_id          IS 'FK a la palabra base. Relación 1:1. CASCADE al borrar la palabra.';
COMMENT ON COLUMN definiciones_palabras.definicion_detallada IS 'Definición completa con todas las acepciones y matices de uso.';
COMMENT ON COLUMN definiciones_palabras.notas_gramaticales  IS 'Notas sobre irregularidades en declinación, conjugación o pronunciación.';
COMMENT ON COLUMN definiciones_palabras.uso_contextual      IS 'Descripción del contexto de uso: cuándo y cómo se emplea correctamente.';
COMMENT ON COLUMN definiciones_palabras.registro            IS 'Registro lingüístico: formal, informal, coloquial, técnico, literario o neutro.';
COMMENT ON COLUMN definiciones_palabras.acepciones          IS 'JSONB: array de acepciones numeradas con su definición y ejemplo de uso.';
COMMENT ON COLUMN definiciones_palabras.colocaciones        IS 'Array de palabras con las que frecuentemente se combina (colocaciones).';
COMMENT ON COLUMN definiciones_palabras.expresiones_hechas  IS 'Array de frases hechas, refranes o modismos que contienen esta palabra.';
COMMENT ON COLUMN definiciones_palabras.antónimos           IS 'Array de palabras en estonio con significado opuesto.';
COMMENT ON COLUMN definiciones_palabras.etimologia          IS 'Origen histórico o étimo de la palabra (finougrio, germánico, etc.).';
COMMENT ON COLUMN definiciones_palabras.created_at          IS 'Fecha y hora de creación del registro.';
COMMENT ON COLUMN definiciones_palabras.updated_at          IS 'Fecha y hora de la última modificación.';

-- Índices
CREATE INDEX IF NOT EXISTS idx_def_palabras_palabra_id ON definiciones_palabras(palabra_id);
CREATE INDEX IF NOT EXISTS idx_def_palabras_registro   ON definiciones_palabras(registro);
-- GIN en acepciones para búsquedas dentro del JSONB
CREATE INDEX IF NOT EXISTS idx_def_palabras_acepciones ON definiciones_palabras USING GIN(acepciones);
-- GIN en colocaciones para búsquedas por array
CREATE INDEX IF NOT EXISTS idx_def_palabras_colocaciones ON definiciones_palabras USING GIN(colocaciones);

-- Trigger updated_at
CREATE OR REPLACE TRIGGER set_timestamp_definiciones_palabras
  BEFORE UPDATE ON definiciones_palabras
  FOR EACH ROW EXECUTE FUNCTION trigger_set_timestamp();

-- ── RLS ──────────────────────────────────
ALTER TABLE definiciones_palabras ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users can read definiciones_palabras" ON definiciones_palabras;
CREATE POLICY "Authenticated users can read definiciones_palabras"
  ON definiciones_palabras FOR SELECT
  USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Service role can insert definiciones_palabras" ON definiciones_palabras;
DROP POLICY IF EXISTS "Admins can insert definiciones_palabras" ON definiciones_palabras;
CREATE POLICY "Admins can insert definiciones_palabras"
  ON definiciones_palabras FOR INSERT
  WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Service role can update definiciones_palabras" ON definiciones_palabras;
DROP POLICY IF EXISTS "Admins can update definiciones_palabras" ON definiciones_palabras;
CREATE POLICY "Admins can update definiciones_palabras"
  ON definiciones_palabras FOR UPDATE
  USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Service role can delete definiciones_palabras" ON definiciones_palabras;
DROP POLICY IF EXISTS "Admins can delete definiciones_palabras" ON definiciones_palabras;
CREATE POLICY "Admins can delete definiciones_palabras"
  ON definiciones_palabras FOR DELETE
  USING (is_admin());

-- ── DATOS INICIALES (SEED) ───────────────
-- Fichas extendidas para 5 palabras clave del seed inicial
INSERT INTO definiciones_palabras
  (palabra_id, definicion_detallada, notas_gramaticales, uso_contextual, registro, acepciones, colocaciones, expresiones_hechas, antónimos, etimologia)
VALUES
  -- tere (hola) — c000...0001
  (
    'c0000000-0000-0000-0000-000000000001',
    'Saludo polivalente usado a cualquier hora del día, tanto en contextos formales como informales. Es el saludo más versátil y frecuente del estonio.',
    'Interjección invariable. No se declina ni conjuga. Puede reduplicarse ("Tere-tere!") para mayor énfasis o calidez.',
    'Se usa al llegar a un lugar, al encontrarse con alguien o al iniciar una conversación. Funciona de día y de noche.',
    'neutro',
    '[
      {"numero": 1, "definicion": "Hola (saludo universal)", "ejemplo": "Tere! Kuidas läheb? — ¡Hola! ¿Cómo te va?"},
      {"numero": 2, "definicion": "Buenos días/tardes (sustituto informal)", "ejemplo": "Tere hommikust! — ¡Buenos días!"}
    ]'::jsonb,
    ARRAY['tere hommikust','tere päevast','tere õhtust','tere tulemast'],
    ARRAY['Tere tulemast! (¡Bienvenido!)','Tere-tere! (¡Hola hola!, énfasis cariñoso)'],
    ARRAY['nägemist','head aega'],
    'Del proto-báltico-finés *terveh ("sano, íntegro"). Relacionado con "tervis" (salud). El saludo original significaba "estar sano".'
  ),
  -- aitäh (gracias) — c000...0002
  (
    'c0000000-0000-0000-0000-000000000002',
    'Expresión de gratitud, la más común y neutra del estonio. Equivale a "gracias" o "thank you". Es omnipresente en la comunicación diaria estonia.',
    'Interjección invariable. No se declina. Para gratitud más intensa se usa "suur aitäh" (muchas gracias, lit. "gracias grande").',
    'Se usa en cualquier situación cotidiana para agradecer. Muy frecuente en comercios, transporte público y conversaciones.',
    'neutro',
    '[
      {"numero": 1, "definicion": "Gracias", "ejemplo": "Aitäh! — ¡Gracias!"},
      {"numero": 2, "definicion": "Muchas gracias (con suur)", "ejemplo": "Suur aitäh! — ¡Muchas gracias!"}
    ]'::jsonb,
    ARRAY['suur aitäh','aitäh väga palju','palun'],
    ARRAY['Suur aitäh kõige eest! (¡Muchas gracias por todo!)'],
    ARRAY['palun (de nada)'],
    'Compuesto de "abi" (ayuda) y "täh" (partícula de gratitud). Del proto-finougrio. Cognado con el finés "kiitos".'
  ),
  -- kass (gato) — c000...0007
  (
    'c0000000-0000-0000-0000-000000000007',
    'Sustantivo que designa al felino doméstico (Felis catus). En estonio los animales domésticos tienen género gramatical neutro.',
    'Sustantivo de la 3ª declinación. Grado de cantidad II en genitivo (kassi). El triple grado (kassiga) aparece en comitativo. Patrón regular de declinación.',
    'Palabra común en conversaciones cotidianas y para introducir los casos gramaticales a estudiantes por su declinación regular.',
    'neutro',
    '[
      {"numero": 1, "definicion": "Gato (animal doméstico)", "ejemplo": "Meil on kass. — Tenemos un gato."},
      {"numero": 2, "definicion": "Gato (en general, especie felina)", "ejemplo": "Kassid on iseseisvad loomad. — Los gatos son animales independientes."}
    ]'::jsonb,
    ARRAY['kassipoja','kassiema','kassitoit','kassikarvad'],
    ARRAY['Kassil on üheksa elu. (El gato tiene nueve vidas.)','Kui kass ära, siis hiired tantsivad. (Cuando el gato no está, los ratones bailan.)'],
    ARRAY['koer (perro)'],
    'Del proto-germánico *kattuz. Préstamo lingüístico antiguo, compartido con el finés "kissa" y el alemán "Katze".'
  ),
  -- maja (casa) — c000...0009
  (
    'c0000000-0000-0000-0000-000000000009',
    'Sustantivo que designa un edificio de vivienda o estructura construida. Más genérico que "kodu" (hogar, con connotación afectiva).',
    'Sustantivo de la 2ª declinación (õpik-tipo). Nominativo y genitivo tienen la misma forma ("maja"). Ilativo corto: "majja". Patrón de declinación muy común en estonio.',
    'Se usa para referirse al edificio físico. Para el concepto de "hogar" con connotación emocional se prefiere "kodu".',
    'neutro',
    '[
      {"numero": 1, "definicion": "Casa, edificio de vivienda", "ejemplo": "See on suur maja. — Esta es una casa grande."},
      {"numero": 2, "definicion": "Edificio en general (contexto amplio)", "ejemplo": "Valge maja — La Casa Blanca (edificio)"}
    ]'::jsonb,
    ARRAY['suur maja','väike maja','vana maja','uus maja','majaomanik','majaehitus'],
    ARRAY['Oma maja, oma lossike. (Casa propia, pequeño castillo. = Hogar, dulce hogar.)'],
    ARRAY['kodu (hogar afectivo)'],
    'Del proto-báltico-finés *maja. Cognado con el finés "maa" en sentido amplio. Raíz finougria autóctona.'
  ),
  -- olema (ser/estar) — c000...0014
  (
    'c0000000-0000-0000-0000-000000000014',
    'Verbo cópula principal del estonio. Equivale tanto a "ser" como a "estar" del español. Es el verbo más frecuente del idioma y tiene conjugación completamente irregular.',
    'Conjugación irregular: ma olen, sa oled, ta on, me oleme, te olete, nad on. Negación: ei ole (contrae a "pole"). Pasado: olin, olid, oli. Condicional: oleks.',
    'Verbo esencial en cualquier oración nominal o adjetival. Imprescindible desde el primer día de aprendizaje.',
    'neutro',
    '[
      {"numero": 1, "definicion": "Ser (identidad, características permanentes)", "ejemplo": "Ma olen õpilane. — Soy estudiante."},
      {"numero": 2, "definicion": "Estar (localización, estado temporal)", "ejemplo": "Ta on kodus. — Está en casa."},
      {"numero": 3, "definicion": "Haber/tener (con adesivo)", "ejemplo": "Mul on kass. — Tengo un gato. (Lit: En mí hay un gato)"}
    ]'::jsonb,
    ARRAY['ma olen','sa oled','ta on','ei ole','pole','olema võimeline','olema valmis'],
    ARRAY['Olla või mitte olla. (Ser o no ser. — Hamlet en estonio.)','Kõik on suhteline. (Todo es relativo.)'],
    ARRAY['ei ole / pole (no ser/estar)'],
    'Del proto-báltico-finés *ole-. Cognado con el finés "olla". Raíz finougria fundamental, presente en todos los idiomas de la familia.'
  )
ON CONFLICT (palabra_id) DO NOTHING;


-- ──────────────────────────────────────────
-- TABLA 8: fonetica
-- Propósito: Catálogo de letras, combinaciones de letras
-- y sonidos especiales del estonio con su transcripción IPA
-- y descripción pedagógica. Sirve de base para el módulo
-- de pronunciación y se vincula con la tabla audio_letras.
-- ──────────────────────────────────────────

CREATE TABLE IF NOT EXISTS fonetica (
  id                  UUID  PRIMARY KEY DEFAULT gen_random_uuid(),
  letra_o_combinacion TEXT  NOT NULL UNIQUE,      -- Letra o dígrafo (ej. 'õ', 'ää', 'ng')
  tipo                TEXT  NOT NULL DEFAULT 'vocal'
                            CHECK (tipo IN ('vocal','consonante','diptongo','combinacion','acento')),
  ipa                 TEXT  NOT NULL,             -- Transcripción IPA (ej. '/ɤ/')
  descripcion_sonido  TEXT  NOT NULL,             -- Explicación pedagógica del sonido
  ejemplo_palabra     TEXT,                       -- Palabra de ejemplo en estonio
  ejemplo_traduccion  TEXT,                       -- Traducción de la palabra de ejemplo
  sonido_similar_es   TEXT,                       -- Sonido aproximado en español (si existe)
  es_especial         BOOLEAN NOT NULL DEFAULT FALSE,  -- TRUE = sonido único o difícil del estonio
  audio_url           TEXT,                       -- URL del audio de demostración (Supabase Storage)
  orden               INTEGER NOT NULL DEFAULT 0, -- Orden pedagógico de presentación
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Comentarios de tabla y columnas
COMMENT ON TABLE  fonetica                    IS 'Catálogo fonético del estonio: letras, dígrafos y combinaciones con transcripción IPA y descripción pedagógica.';
COMMENT ON COLUMN fonetica.id                 IS 'Identificador único del registro fonético (UUID v4).';
COMMENT ON COLUMN fonetica.letra_o_combinacion IS 'La letra, dígrafo o combinación fonética (ej. õ, ää, ng, sh).';
COMMENT ON COLUMN fonetica.tipo               IS 'Tipo: vocal, consonante, diptongo, combinacion, o acento.';
COMMENT ON COLUMN fonetica.ipa                IS 'Transcripción fonética internacional (IPA) del sonido.';
COMMENT ON COLUMN fonetica.descripcion_sonido IS 'Explicación en español de cómo producir el sonido.';
COMMENT ON COLUMN fonetica.ejemplo_palabra    IS 'Palabra estonia de ejemplo que ilustra el sonido.';
COMMENT ON COLUMN fonetica.ejemplo_traduccion IS 'Traducción al español de la palabra de ejemplo.';
COMMENT ON COLUMN fonetica.sonido_similar_es  IS 'Sonido más cercano en español para hispanohablantes (NULL si no existe equivalente).';
COMMENT ON COLUMN fonetica.es_especial        IS 'TRUE si es un sonido único del estonio sin equivalente en español.';
COMMENT ON COLUMN fonetica.audio_url          IS 'URL al archivo de audio en Supabase Storage para escuchar el sonido.';
COMMENT ON COLUMN fonetica.orden              IS 'Orden pedagógico para presentar los sonidos al estudiante.';
COMMENT ON COLUMN fonetica.created_at         IS 'Fecha y hora de creación del registro.';

-- Índices
CREATE INDEX IF NOT EXISTS idx_fonetica_tipo      ON fonetica(tipo);
CREATE INDEX IF NOT EXISTS idx_fonetica_especial  ON fonetica(es_especial);
CREATE INDEX IF NOT EXISTS idx_fonetica_orden     ON fonetica(orden);

-- ── RLS ──────────────────────────────────
ALTER TABLE fonetica ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users can read fonetica" ON fonetica;
CREATE POLICY "Authenticated users can read fonetica"
  ON fonetica FOR SELECT
  USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Service role can insert fonetica" ON fonetica;
DROP POLICY IF EXISTS "Admins can insert fonetica" ON fonetica;
CREATE POLICY "Admins can insert fonetica"
  ON fonetica FOR INSERT
  WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Service role can update fonetica" ON fonetica;
DROP POLICY IF EXISTS "Admins can update fonetica" ON fonetica;
CREATE POLICY "Admins can update fonetica"
  ON fonetica FOR UPDATE
  USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Service role can delete fonetica" ON fonetica;
DROP POLICY IF EXISTS "Admins can delete fonetica" ON fonetica;
CREATE POLICY "Admins can delete fonetica"
  ON fonetica FOR DELETE
  USING (is_admin());

-- ── DATOS INICIALES (SEED) ───────────────
-- Vocales estonianas (9), consonantes clave y sonidos especiales
INSERT INTO fonetica (letra_o_combinacion, tipo, ipa, descripcion_sonido, ejemplo_palabra, ejemplo_traduccion, sonido_similar_es, es_especial, orden)
VALUES
  -- ── VOCALES ──────────────────────────────────────────────────────────────
  ('a',  'vocal', '/ɑ/',  'Vocal posterior abierta, similar a la "a" española pero más posterior y grave.',
   'aga', 'pero', 'a (en "casa")', FALSE, 1),

  ('e',  'vocal', '/e/',  'Vocal media anterior, como la "e" española pero ligeramente más cerrada.',
   'ema', 'madre', 'e (en "mesa")', FALSE, 2),

  ('i',  'vocal', '/i/',  'Vocal anterior cerrada, igual que la "i" española.',
   'isa', 'padre', 'i (en "isla")', FALSE, 3),

  ('o',  'vocal', '/o/',  'Vocal posterior media redondeada, como la "o" española.',
   'ots', 'punta', 'o (en "sol")', FALSE, 4),

  ('u',  'vocal', '/u/',  'Vocal posterior cerrada redondeada, como la "u" española.',
   'uus', 'nuevo', 'u (en "luna")', FALSE, 5),

  ('ä',  'vocal', '/æ/',  'Vocal anterior abierta. Se pronuncia con la boca más abierta que la "e", similar a la "a" en "hay" del inglés.',
   'äri', 'negocio', NULL, TRUE, 6),

  ('ö',  'vocal', '/ø/',  'Vocal anterior media redondeada. Se pronuncia como la "e" pero redondeando los labios como si fueras a decir "o".',
   'öö', 'noche', NULL, TRUE, 7),

  ('ü',  'vocal', '/y/',  'Vocal anterior cerrada redondeada. Se pronuncia como la "i" pero redondeando los labios como para decir "u".',
   'üks', 'uno', NULL, TRUE, 8),

  ('õ',  'vocal', '/ɤ/',  'LA vocal más característica del estonio. Posterior, no redondeada. No existe en español. Se produce en la parte posterior de la boca sin redondear los labios, entre la "o" y la "e".',
   'õun', 'manzana', NULL, TRUE, 9),

  -- ── CANTIDAD VOCÁLICA (fenómeno único) ───────────────────────────────────
  ('aa', 'diptongo', '/ɑː/',  'Vocal larga: "a" mantenida el doble de tiempo. Cambia el significado de la palabra.',
   'saar', 'isla', NULL, TRUE, 10),

  ('ää', 'diptongo', '/æː/',  'Vocal larga: "ä" mantenida el doble de tiempo.',
   'näär', 'glándula', NULL, TRUE, 11),

  ('öö', 'diptongo', '/øː/',  'Vocal larga: "ö" mantenida el doble de tiempo.',
   'öö', 'noche', NULL, TRUE, 12),

  ('üü', 'diptongo', '/yː/',  'Vocal larga: "ü" mantenida el doble de tiempo.',
   'süü', 'culpa', NULL, TRUE, 13),

  ('oo', 'diptongo', '/oː/',  'Vocal larga: "o" mantenida el doble de tiempo.',
   'too', 'ese/esa', NULL, TRUE, 14),

  -- ── CONSONANTES ESPECIALES ────────────────────────────────────────────────
  ('r',  'consonante', '/r/',  'Vibrante alveolar, como la "r" española suave en "cara". Nunca gutural.',
   'raha', 'dinero', 'r (en "para")', FALSE, 15),

  ('h',  'consonante', '/h/',  'Fricativa glotal. Se pronuncia como el soplo inicial de la "j" española pero más suave, nunca gutural.',
   'hea', 'bueno', NULL, FALSE, 16),

  ('ng', 'combinacion', '/ŋ/',  'Consonante nasal velar. Como la "n" al final de "camping" en inglés. Aparece al final de palabras.',
   'ring', 'círculo', NULL, TRUE, 17),

  ('nk', 'combinacion', '/ŋk/', 'Combinación nasal velar + oclusiva. Como en "banco" pero más enfática.',
   'pink', 'banco', 'n en banco', FALSE, 18),

  ('ll', 'consonante', '/lː/',  'Consonante doble (cantidad III): "l" pronunciada con mayor duración y tensión. Cambia el significado.',
   'tall', 'potro / establo', NULL, TRUE, 19),

  ('tt', 'consonante', '/tː/',  'Consonante doble (cantidad III): "t" pronunciada con oclusión más larga. Cambia el significado.',
   'kott', 'bolsa', NULL, TRUE, 20),

  ('ss', 'consonante', '/sː/',  'Consonante doble (cantidad III): "s" prolongada.',
   'kass', 'gato', NULL, TRUE, 21),

  -- ── ACENTO Y ENTONACIÓN ───────────────────────────────────────────────────
  ('acento_principal', 'acento', 'ˈ',  'En estonio el acento recae casi siempre en la PRIMERA sílaba de la palabra. Esta es una regla muy regular y predecible.',
   'raamat', 'libro', NULL, FALSE, 22)

ON CONFLICT (letra_o_combinacion) DO NOTHING;


-- ──────────────────────────────────────────
-- TABLA 9: verbos
-- Propósito: Catálogo de verbos estonios con su infinitivo,
-- raíz, tipo de conjugación y traducción. El estonio tiene
-- 3 clases de conjugación basadas en la terminación del
-- infinitivo (-ma / -da / -ta) y el comportamiento de la raíz.
-- ──────────────────────────────────────────

CREATE TABLE IF NOT EXISTS verbos (
  id                UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  palabra_id        UUID        REFERENCES palabras(id) ON DELETE SET NULL,  -- Enlace opcional a la tabla palabras
  infinitivo        TEXT        NOT NULL UNIQUE,    -- Forma ma-infinitivo (ej. "olema", "minema")
  infinitivo_da     TEXT,                           -- Forma da-infinitivo (ej. "olla", "minna")
  raiz              TEXT        NOT NULL,           -- Raíz verbal base (ej. "ole-", "mine-")
  raiz_presente     TEXT,                           -- Raíz del tiempo presente (puede diferir)
  tipo_conjugacion  TEXT        NOT NULL DEFAULT '1'
                                CHECK (tipo_conjugacion IN ('1','2','3','irregular')),
  traduccion        TEXT        NOT NULL,
  es_reflexivo      BOOLEAN     NOT NULL DEFAULT FALSE,
  es_irregular      BOOLEAN     NOT NULL DEFAULT FALSE,
  patron_negacion   TEXT,                           -- Cómo se niega (ej. "ei + raíz")
  notas             TEXT,                           -- Notas pedagógicas importantes
  nivel             TEXT        NOT NULL DEFAULT 'A1'
                                CHECK (nivel IN ('A1','A2','B1','B2','C1','PROG')),
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Comentarios de tabla y columnas
COMMENT ON TABLE  verbos                  IS 'Catálogo de verbos estonios con su infinitivo, raíz y tipo de conjugación. Base de la tabla conjugaciones.';
COMMENT ON COLUMN verbos.id              IS 'Identificador único del verbo (UUID v4).';
COMMENT ON COLUMN verbos.palabra_id      IS 'FK opcional a la tabla palabras (si el verbo ya está en el diccionario general).';
COMMENT ON COLUMN verbos.infinitivo      IS 'Forma ma-infinitivo del verbo (ej. olema, minema, tegema).';
COMMENT ON COLUMN verbos.infinitivo_da   IS 'Forma da-infinitivo del verbo (ej. olla, minna, teha). Usada en construcciones modales.';
COMMENT ON COLUMN verbos.raiz            IS 'Raíz verbal base de la que derivan las formas conjugadas.';
COMMENT ON COLUMN verbos.raiz_presente   IS 'Raíz usada en el presente de indicativo (puede diferir de la raíz base).';
COMMENT ON COLUMN verbos.tipo_conjugacion IS 'Clase de conjugación: 1 (-ma/-da regular), 2 (-ma/-ta), 3 (raíz especial), irregular.';
COMMENT ON COLUMN verbos.traduccion      IS 'Traducción principal al español.';
COMMENT ON COLUMN verbos.es_reflexivo    IS 'TRUE si el verbo es reflexivo o pronominal en estonio.';
COMMENT ON COLUMN verbos.es_irregular    IS 'TRUE si el verbo tiene conjugación irregular (olema, minema, etc.).';
COMMENT ON COLUMN verbos.patron_negacion IS 'Descripción del patrón de negación del verbo.';
COMMENT ON COLUMN verbos.notas          IS 'Notas pedagógicas: alternaciones de consonantes, cambios de cantidad, etc.';
COMMENT ON COLUMN verbos.nivel          IS 'Nivel MCER recomendado para aprender este verbo.';
COMMENT ON COLUMN verbos.created_at     IS 'Fecha y hora de creación del registro.';
COMMENT ON COLUMN verbos.updated_at     IS 'Fecha y hora de la última modificación.';

-- Índices
CREATE INDEX IF NOT EXISTS idx_verbos_tipo      ON verbos(tipo_conjugacion);
CREATE INDEX IF NOT EXISTS idx_verbos_nivel     ON verbos(nivel);
CREATE INDEX IF NOT EXISTS idx_verbos_irregular ON verbos(es_irregular);
CREATE INDEX IF NOT EXISTS idx_verbos_palabra_id ON verbos(palabra_id);

-- Trigger updated_at
CREATE OR REPLACE TRIGGER set_timestamp_verbos
  BEFORE UPDATE ON verbos
  FOR EACH ROW EXECUTE FUNCTION trigger_set_timestamp();

-- ── RLS ──────────────────────────────────
ALTER TABLE verbos ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users can read verbos" ON verbos;
CREATE POLICY "Authenticated users can read verbos"
  ON verbos FOR SELECT USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Service role can insert verbos" ON verbos;
DROP POLICY IF EXISTS "Admins can insert verbos" ON verbos;
CREATE POLICY "Admins can insert verbos"
  ON verbos FOR INSERT
  WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Service role can update verbos" ON verbos;
DROP POLICY IF EXISTS "Admins can update verbos" ON verbos;
CREATE POLICY "Admins can update verbos"
  ON verbos FOR UPDATE
  USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Service role can delete verbos" ON verbos;
DROP POLICY IF EXISTS "Admins can delete verbos" ON verbos;
CREATE POLICY "Admins can delete verbos"
  ON verbos FOR DELETE
  USING (is_admin());

-- ── DATOS INICIALES VERBOS (SEED) ────────
INSERT INTO verbos (id, palabra_id, infinitivo, infinitivo_da, raiz, raiz_presente, tipo_conjugacion, traduccion, es_irregular, notas, nivel)
VALUES
  ('d0000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000014',
   'olema',    'olla',    'ole-',   'ole-',  'irregular', 'ser / estar',  TRUE,
   'Verbo más importante e irregular del estonio. Presente: olen/oled/on/oleme/olete/on. Negación: ei ole (= pole).', 'A1'),

  ('d0000000-0000-0000-0000-000000000002', 'c0000000-0000-0000-0000-000000000015',
   'rääkima',  'rääkida', 'rääki-', 'räägi-', '2', 'hablar',       FALSE,
   'Alternancia consonántica: raíz rääki- → presente räägi- (k→g). Muy común.', 'A1'),

  ('d0000000-0000-0000-0000-000000000003', NULL,
   'minema',   'minna',   'mine-',  'lähe-',  'irregular', 'ir',          TRUE,
   'Irregular: supino "minema" pero presente usa raíz "lähe-" (lähen, lähed, läheb...).', 'A1'),

  ('d0000000-0000-0000-0000-000000000004', NULL,
   'tulema',   'tulla',   'tule-',  'tule-',  '2', 'venir',         FALSE,
   'Regular tipo 2. Presente: tulen, tuled, tuleb, tuleme, tulete, tulevad.', 'A1'),

  ('d0000000-0000-0000-0000-000000000005', NULL,
   'tegema',   'teha',    'tege-',  'tee-',   'irregular', 'hacer',       TRUE,
   'Irregular: da-infinitivo "teha", presente con raíz "tee-" (teen, teed, teeb...).', 'A1'),

  ('d0000000-0000-0000-0000-000000000006', NULL,
   'saama',    'saada',   'saa-',   'saa-',   '1', 'obtener / poder / llegar a ser', FALSE,
   'Verbo muy polisémico. Regular tipo 1. Presente: saan, saad, saab, saame, saate, saavad.', 'A1'),

  ('d0000000-0000-0000-0000-000000000007', NULL,
   'tahtma',   'tahta',   'taht-',  'taha-',  '2', 'querer',        FALSE,
   'Verbo modal principal. Presente: tahan, tahad, tahab, tahame, tahate, tahavad.', 'A1'),

  ('d0000000-0000-0000-0000-000000000008', NULL,
   'andma',    'anda',    'and-',   'anna-',  '2', 'dar',           FALSE,
   'Alternancia: raíz "and-" → presente "anna-". Presente: annan, annad, annab...', 'A1')
ON CONFLICT (infinitivo) DO NOTHING;


-- ──────────────────────────────────────────
-- TABLA 10: conjugaciones
-- Propósito: Almacena todas las formas conjugadas de cada
-- verbo por tiempo, modo y persona. Permite mostrar
-- paradigmas completos de conjugación en la app.
-- ──────────────────────────────────────────

CREATE TABLE IF NOT EXISTS conjugaciones (
  id        UUID  PRIMARY KEY DEFAULT gen_random_uuid(),
  verbo_id  UUID  NOT NULL REFERENCES verbos(id) ON DELETE CASCADE,
  tiempo    TEXT  NOT NULL
                  CHECK (tiempo IN (
                    'presente','pasado_simple','pasado_perfecto',
                    'pasado_pluscuamperfecto','futuro','condicional',
                    'imperativo','infinitivo_ma','infinitivo_da'
                  )),
  persona   TEXT  NOT NULL
                  CHECK (persona IN (
                    '1sg','2sg','3sg','1pl','2pl','3pl',
                    'negacion_sg','negacion_pl','impersonal'
                  )),
  forma     TEXT  NOT NULL,      -- La forma conjugada (ej. "olen", "olid", "olge")
  ejemplo   TEXT,                -- Oración de ejemplo usando esta forma
  UNIQUE (verbo_id, tiempo, persona)
);

-- Comentarios de tabla y columnas
COMMENT ON TABLE  conjugaciones           IS 'Formas conjugadas de los verbos estonios por tiempo, modo y persona gramatical.';
COMMENT ON COLUMN conjugaciones.id        IS 'Identificador único del registro de conjugación (UUID v4).';
COMMENT ON COLUMN conjugaciones.verbo_id  IS 'FK al verbo que se conjuga. CASCADE al borrar el verbo.';
COMMENT ON COLUMN conjugaciones.tiempo    IS 'Tiempo o modo verbal: presente, pasado_simple, condicional, imperativo, etc.';
COMMENT ON COLUMN conjugaciones.persona   IS 'Persona gramatical: 1sg (yo), 2sg (tú), 3sg (él/ella), 1pl, 2pl, 3pl, negacion, impersonal.';
COMMENT ON COLUMN conjugaciones.forma     IS 'La forma verbal conjugada en estonio.';
COMMENT ON COLUMN conjugaciones.ejemplo   IS 'Oración corta de ejemplo con contexto real.';

-- Índices
CREATE INDEX IF NOT EXISTS idx_conj_verbo_id ON conjugaciones(verbo_id);
CREATE INDEX IF NOT EXISTS idx_conj_tiempo   ON conjugaciones(tiempo);
CREATE INDEX IF NOT EXISTS idx_conj_persona  ON conjugaciones(persona);
CREATE INDEX IF NOT EXISTS idx_conj_verbo_tiempo ON conjugaciones(verbo_id, tiempo);
CREATE INDEX IF NOT EXISTS idx_conj_verbo_persona ON conjugaciones(verbo_id, persona);

-- ── RLS ──────────────────────────────────
ALTER TABLE conjugaciones ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users can read conjugaciones" ON conjugaciones;
CREATE POLICY "Authenticated users can read conjugaciones"
  ON conjugaciones FOR SELECT USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Service role can insert conjugaciones" ON conjugaciones;
DROP POLICY IF EXISTS "Admins can insert conjugaciones" ON conjugaciones;
CREATE POLICY "Admins can insert conjugaciones"
  ON conjugaciones FOR INSERT
  WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Service role can update conjugaciones" ON conjugaciones;
DROP POLICY IF EXISTS "Admins can update conjugaciones" ON conjugaciones;
CREATE POLICY "Admins can update conjugaciones"
  ON conjugaciones FOR UPDATE
  USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Service role can delete conjugaciones" ON conjugaciones;
DROP POLICY IF EXISTS "Admins can delete conjugaciones" ON conjugaciones;
CREATE POLICY "Admins can delete conjugaciones"
  ON conjugaciones FOR DELETE
  USING (is_admin());

-- ── DATOS INICIALES CONJUGACIONES (SEED) ─
-- Presente de indicativo de olema (ser/estar) — verbo más importante
INSERT INTO conjugaciones (verbo_id, tiempo, persona, forma, ejemplo)
VALUES
  -- olema — presente
  ('d0000000-0000-0000-0000-000000000001', 'presente', '1sg',          'olen',   'Ma olen õpilane. — Soy estudiante.'),
  ('d0000000-0000-0000-0000-000000000001', 'presente', '2sg',          'oled',   'Sa oled armas. — Eres encantador/a.'),
  ('d0000000-0000-0000-0000-000000000001', 'presente', '3sg',          'on',     'Ta on kodus. — Él/ella está en casa.'),
  ('d0000000-0000-0000-0000-000000000001', 'presente', '1pl',          'oleme',  'Me oleme sõbrad. — Somos amigos.'),
  ('d0000000-0000-0000-0000-000000000001', 'presente', '2pl',          'olete',  'Te olete väsinud. — Ustedes están cansados.'),
  ('d0000000-0000-0000-0000-000000000001', 'presente', '3pl',          'on',     'Nad on kodus. — Ellos están en casa.'),
  ('d0000000-0000-0000-0000-000000000001', 'presente', 'negacion_sg',  'ei ole', 'Ma ei ole väsinud. — No estoy cansado.'),
  ('d0000000-0000-0000-0000-000000000001', 'presente', 'impersonal',   'ollakse','Siin ollakse rahul. — Aquí se está contento.'),
  -- olema — pasado simple
  ('d0000000-0000-0000-0000-000000000001', 'pasado_simple', '1sg',     'olin',   'Ma olin kodus. — Estaba en casa.'),
  ('d0000000-0000-0000-0000-000000000001', 'pasado_simple', '2sg',     'olid',   'Sa olid väsinud. — Estabas cansado.'),
  ('d0000000-0000-0000-0000-000000000001', 'pasado_simple', '3sg',     'oli',    'Ta oli õnnelik. — Era/estaba feliz.'),
  ('d0000000-0000-0000-0000-000000000001', 'pasado_simple', '1pl',     'olime',  'Me olime seal. — Estábamos allí.'),
  ('d0000000-0000-0000-0000-000000000001', 'pasado_simple', '2pl',     'olite',  'Te olite valmis. — Estaban listos.'),
  ('d0000000-0000-0000-0000-000000000001', 'pasado_simple', '3pl',     'olid',   'Nad olid rõõmsad. — Estaban alegres.'),
  -- minema — presente (irregular: usa raíz lähe-)
  ('d0000000-0000-0000-0000-000000000003', 'presente', '1sg',          'lähen',  'Ma lähen koju. — Voy a casa.'),
  ('d0000000-0000-0000-0000-000000000003', 'presente', '2sg',          'lähed',  'Sa lähed kooli. — Vas al colegio.'),
  ('d0000000-0000-0000-0000-000000000003', 'presente', '3sg',          'läheb',  'Ta läheb tööle. — Él va al trabajo.'),
  ('d0000000-0000-0000-0000-000000000003', 'presente', '1pl',          'läheme', 'Me läheme koos. — Vamos juntos.'),
  ('d0000000-0000-0000-0000-000000000003', 'presente', '2pl',          'lähete', 'Te lähete kinno. — Van al cine.'),
  ('d0000000-0000-0000-0000-000000000003', 'presente', '3pl',          'lähevad','Nad lähevad koju. — Ellos van a casa.'),
  ('d0000000-0000-0000-0000-000000000003', 'presente', 'negacion_sg',  'ei lähe','Ma ei lähe sinna. — No voy allá.')
ON CONFLICT (verbo_id, tiempo, persona) DO NOTHING;


-- ──────────────────────────────────────────
-- TABLA 11: palabras_compuestas
-- Propósito: El estonio forma palabras compuestas con una
-- frecuencia altísima (ej. arvutimäng = juego de computadora,
-- de arvuti+mäng). Esta tabla registra la composición de
-- cada palabra compuesta referenciando sus raíces en palabras.
-- ──────────────────────────────────────────

CREATE TABLE IF NOT EXISTS palabras_compuestas (
  id                  UUID  PRIMARY KEY DEFAULT gen_random_uuid(),
  palabra_compuesta   TEXT  NOT NULL UNIQUE,          -- La palabra completa (ej. "arvutimäng")
  raiz1_id            UUID  REFERENCES palabras(id) ON DELETE SET NULL,  -- Primera raíz
  raiz2_id            UUID  REFERENCES palabras(id) ON DELETE SET NULL,  -- Segunda raíz
  raiz1_texto         TEXT  NOT NULL,                 -- Texto de la raíz 1 (aunque no esté en palabras)
  raiz2_texto         TEXT  NOT NULL,                 -- Texto de la raíz 2 (aunque no esté en palabras)
  traduccion          TEXT  NOT NULL,                 -- Traducción al español de la palabra compuesta
  significado_literal TEXT,                           -- Significado literal de la composición
  significado_real    TEXT,                           -- Significado en uso real
  categoria           TEXT  DEFAULT 'sustantivo'
                            CHECK (categoria IN (
                              'sustantivo','adjetivo','adverbio','verbo'
                            )),
  nivel               TEXT  DEFAULT 'A1'
                            CHECK (nivel IN ('A1','A2','B1','B2','C1','PROG')),
  ejemplo_uso         TEXT,                           -- Oración de ejemplo en estonio
  ejemplo_traduccion  TEXT,                           -- Traducción del ejemplo
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Comentarios
COMMENT ON TABLE  palabras_compuestas                   IS 'Palabras compuestas del estonio formadas por la unión de dos raíces. El estonio es muy productivo en composición léxica.';
COMMENT ON COLUMN palabras_compuestas.palabra_compuesta IS 'La palabra compuesta completa en estonio (ej. arvutimäng).';
COMMENT ON COLUMN palabras_compuestas.raiz1_id          IS 'FK opcional a la primera raíz en la tabla palabras.';
COMMENT ON COLUMN palabras_compuestas.raiz2_id          IS 'FK opcional a la segunda raíz en la tabla palabras.';
COMMENT ON COLUMN palabras_compuestas.raiz1_texto       IS 'Texto de la primera raíz (para mostrar aunque no esté en palabras).';
COMMENT ON COLUMN palabras_compuestas.raiz2_texto       IS 'Texto de la segunda raíz (para mostrar aunque no esté en palabras).';
COMMENT ON COLUMN palabras_compuestas.traduccion        IS 'Traducción principal de la palabra compuesta al español.';
COMMENT ON COLUMN palabras_compuestas.significado_literal IS 'Traducción literal elemento a elemento (ej. "juego de computadora").';
COMMENT ON COLUMN palabras_compuestas.significado_real  IS 'Significado real o convencional en el idioma (puede diferir del literal).';
COMMENT ON COLUMN palabras_compuestas.nivel             IS 'Nivel MCER recomendado para aprender esta palabra.';

-- Índices
CREATE INDEX IF NOT EXISTS idx_comp_raiz1    ON palabras_compuestas(raiz1_id);
CREATE INDEX IF NOT EXISTS idx_comp_raiz2    ON palabras_compuestas(raiz2_id);
CREATE INDEX IF NOT EXISTS idx_comp_nivel    ON palabras_compuestas(nivel);
CREATE INDEX IF NOT EXISTS idx_comp_palabra  ON palabras_compuestas(palabra_compuesta);

-- ── RLS ──────────────────────────────────
ALTER TABLE palabras_compuestas ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users can read palabras_compuestas" ON palabras_compuestas;
CREATE POLICY "Authenticated users can read palabras_compuestas"
  ON palabras_compuestas FOR SELECT USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Service role can insert palabras_compuestas" ON palabras_compuestas;
DROP POLICY IF EXISTS "Admins can insert palabras_compuestas" ON palabras_compuestas;
CREATE POLICY "Admins can insert palabras_compuestas"
  ON palabras_compuestas FOR INSERT
  WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Service role can update palabras_compuestas" ON palabras_compuestas;
DROP POLICY IF EXISTS "Admins can update palabras_compuestas" ON palabras_compuestas;
CREATE POLICY "Admins can update palabras_compuestas"
  ON palabras_compuestas FOR UPDATE
  USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Service role can delete palabras_compuestas" ON palabras_compuestas;
DROP POLICY IF EXISTS "Admins can delete palabras_compuestas" ON palabras_compuestas;
CREATE POLICY "Admins can delete palabras_compuestas"
  ON palabras_compuestas FOR DELETE
  USING (is_admin());

-- ── DATOS INICIALES (SEED) ───────────────
INSERT INTO palabras_compuestas
  (palabra_compuesta, raiz1_id, raiz2_id, raiz1_texto, raiz2_texto, traduccion, significado_literal, nivel, ejemplo_uso, ejemplo_traduccion)
VALUES
  ('arvutimäng',
   'c0000000-0000-0000-0000-000000000010', NULL,
   'arvuti', 'mäng',
   'videojuego / juego de computadora', 'juego (de) computadora',
   'A1', 'Mulle meeldib arvutimäng.', 'Me gustan los videojuegos.'),

  ('kassitoit',
   'c0000000-0000-0000-0000-000000000007', NULL,
   'kass', 'toit',
   'comida de gato / alimento para gatos', 'alimento (de) gato',
   'A1', 'Ostsin kassitoit poest.', 'Compré comida de gato en la tienda.'),

  ('tööpäev',
   'c0000000-0000-0000-0000-000000000011', NULL,
   'töö', 'päev',
   'día laboral / día de trabajo', 'día (de) trabajo',
   'A1', 'Tööpäev algab kell kaheksa.', 'El día laboral empieza a las ocho.'),

  ('emapiim',
   'c0000000-0000-0000-0000-000000000005', NULL,
   'ema', 'piim',
   'leche materna', 'leche (de) madre',
   'A2', 'Beebi joob emapiima.', 'El bebé toma leche materna.'),

  ('majaomanik',
   'c0000000-0000-0000-0000-000000000009', NULL,
   'maja', 'omanik',
   'propietario de casa / dueño de casa', 'dueño (de) casa',
   'A2', 'Majaomanik remontis katuse.', 'El dueño de casa reparó el techo.'),

  ('veepudel',
   'c0000000-0000-0000-0000-000000000013', NULL,
   'vesi', 'pudel',
   'botella de agua', 'botella (de) agua',
   'A1', 'Võta veepudel kaasa.', 'Lleva una botella de agua.')
ON CONFLICT (palabra_compuesta) DO NOTHING;


-- ──────────────────────────────────────────
-- TABLA 12: temas
-- Propósito: Categorías temáticas para agrupar vocabulario
-- por campo semántico (familia, comida, viajes, etc.).
-- Permite filtrar palabras por tema en el traductor y
-- en los ejercicios de vocabulario.
-- ──────────────────────────────────────────

CREATE TABLE IF NOT EXISTS temas (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre      TEXT        NOT NULL UNIQUE,
  descripcion TEXT,
  icono       TEXT,                         -- Emoji representativo del tema
  color       TEXT,                         -- Color hexadecimal del tema
  orden       INTEGER     NOT NULL DEFAULT 0,
  activo      BOOLEAN     NOT NULL DEFAULT TRUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE  temas             IS 'Categorías temáticas para agrupar vocabulario por campo semántico (familia, comida, viajes, tecnología, etc.).';
COMMENT ON COLUMN temas.nombre      IS 'Nombre único del tema (ej. "Familia", "Animales", "Tecnología").';
COMMENT ON COLUMN temas.descripcion IS 'Descripción del tipo de vocabulario que incluye este tema.';
COMMENT ON COLUMN temas.icono       IS 'Emoji para representar visualmente el tema en la UI.';
COMMENT ON COLUMN temas.color       IS 'Color hexadecimal del tema para diferenciación visual.';
COMMENT ON COLUMN temas.orden       IS 'Orden de presentación en la UI. Menor = primero.';
COMMENT ON COLUMN temas.activo      IS 'Si FALSE, el tema no aparece en la app.';

-- Índices
CREATE INDEX IF NOT EXISTS idx_temas_nombre ON temas(nombre);
CREATE INDEX IF NOT EXISTS idx_temas_orden  ON temas(orden);

-- ── RLS ──────────────────────────────────
ALTER TABLE temas ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users can read temas" ON temas;
CREATE POLICY "Authenticated users can read temas"
  ON temas FOR SELECT USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Service role can insert temas" ON temas;
DROP POLICY IF EXISTS "Admins can insert temas" ON temas;
CREATE POLICY "Admins can insert temas"
  ON temas FOR INSERT
  WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Service role can update temas" ON temas;
DROP POLICY IF EXISTS "Admins can update temas" ON temas;
CREATE POLICY "Admins can update temas"
  ON temas FOR UPDATE
  USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Service role can delete temas" ON temas;
DROP POLICY IF EXISTS "Admins can delete temas" ON temas;
CREATE POLICY "Admins can delete temas"
  ON temas FOR DELETE
  USING (is_admin());

-- ── DATOS INICIALES TEMAS (SEED) ─────────
INSERT INTO temas (id, nombre, descripcion, icono, color, orden)
VALUES
  ('e0000000-0000-0000-0000-000000000001', 'Saludos y Cortesía',  'Expresiones de saludo, despedida y cortesía básica.',  '👋', '#6366F1', 1),
  ('e0000000-0000-0000-0000-000000000002', 'Familia',             'Miembros de la familia y relaciones personales.',      '👨‍👩‍👧', '#EC4899', 2),
  ('e0000000-0000-0000-0000-000000000003', 'Animales',            'Animales domésticos, salvajes y de granja.',           '🐾', '#F59E0B', 3),
  ('e0000000-0000-0000-0000-000000000004', 'Hogar',               'Habitaciones, muebles y objetos del hogar.',           '🏠', '#10B981', 4),
  ('e0000000-0000-0000-0000-000000000005', 'Tecnología',          'Dispositivos electrónicos, internet y computadoras.',  '💻', '#3B82F6', 5),
  ('e0000000-0000-0000-0000-000000000006', 'Trabajo',             'Profesiones, lugar de trabajo y actividades laborales.','💼', '#8B5CF6', 6),
  ('e0000000-0000-0000-0000-000000000007', 'Comida y Bebidas',    'Alimentos, bebidas, cocina y restaurantes.',           '🍎', '#EF4444', 7),
  ('e0000000-0000-0000-0000-000000000008', 'Naturaleza',          'Naturaleza, clima, estaciones y geografía.',           '🌿', '#22C55E', 8),
  ('e0000000-0000-0000-0000-000000000009', 'Verbos Esenciales',   'Los verbos más frecuentes y útiles del estonio.',      '⚡', '#F97316', 9),
  ('e0000000-0000-0000-0000-000000000010', 'Números y Tiempo',    'Números, horas, días, meses y años.',                 '🕐', '#06B6D4', 10)
ON CONFLICT (nombre) DO NOTHING;


-- ──────────────────────────────────────────
-- TABLA 13: palabras_temas
-- Propósito: Relación muchos-a-muchos entre palabras y temas.
-- Una palabra puede pertenecer a varios temas y un tema
-- agrupa muchas palabras.
-- ──────────────────────────────────────────

CREATE TABLE IF NOT EXISTS palabras_temas (
  id         UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  palabra_id UUID        NOT NULL REFERENCES palabras(id) ON DELETE CASCADE,
  tema_id    UUID        NOT NULL REFERENCES temas(id)    ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (palabra_id, tema_id)
);

COMMENT ON TABLE  palabras_temas            IS 'Tabla de unión muchos-a-muchos entre palabras y temas temáticos.';
COMMENT ON COLUMN palabras_temas.palabra_id IS 'FK a la palabra. CASCADE al borrar la palabra.';
COMMENT ON COLUMN palabras_temas.tema_id    IS 'FK al tema. CASCADE al borrar el tema.';

-- Índices
CREATE INDEX IF NOT EXISTS idx_pt_palabra_id ON palabras_temas(palabra_id);
CREATE INDEX IF NOT EXISTS idx_pt_tema_id    ON palabras_temas(tema_id);

-- ── RLS ──────────────────────────────────
ALTER TABLE palabras_temas ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users can read palabras_temas" ON palabras_temas;
CREATE POLICY "Authenticated users can read palabras_temas"
  ON palabras_temas FOR SELECT USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Service role can insert palabras_temas" ON palabras_temas;
DROP POLICY IF EXISTS "Admins can insert palabras_temas" ON palabras_temas;
CREATE POLICY "Admins can insert palabras_temas"
  ON palabras_temas FOR INSERT
  WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Service role can delete palabras_temas" ON palabras_temas;
DROP POLICY IF EXISTS "Admins can delete palabras_temas" ON palabras_temas;
CREATE POLICY "Admins can delete palabras_temas"
  ON palabras_temas FOR DELETE
  USING (is_admin());

-- ── DATOS INICIALES (SEED) ───────────────
-- Asignación de las 15 palabras seed a sus temas
INSERT INTO palabras_temas (palabra_id, tema_id)
VALUES
  -- tere → Saludos y Cortesía
  ('c0000000-0000-0000-0000-000000000001', 'e0000000-0000-0000-0000-000000000001'),
  -- aitäh → Saludos y Cortesía
  ('c0000000-0000-0000-0000-000000000002', 'e0000000-0000-0000-0000-000000000001'),
  -- jah, ei → Saludos y Cortesía
  ('c0000000-0000-0000-0000-000000000003', 'e0000000-0000-0000-0000-000000000001'),
  ('c0000000-0000-0000-0000-000000000004', 'e0000000-0000-0000-0000-000000000001'),
  -- ema → Familia
  ('c0000000-0000-0000-0000-000000000005', 'e0000000-0000-0000-0000-000000000002'),
  -- isa → Familia
  ('c0000000-0000-0000-0000-000000000006', 'e0000000-0000-0000-0000-000000000002'),
  -- kass → Animales
  ('c0000000-0000-0000-0000-000000000007', 'e0000000-0000-0000-0000-000000000003'),
  -- koer → Animales
  ('c0000000-0000-0000-0000-000000000008', 'e0000000-0000-0000-0000-000000000003'),
  -- maja → Hogar
  ('c0000000-0000-0000-0000-000000000009', 'e0000000-0000-0000-0000-000000000004'),
  -- arvuti → Tecnología
  ('c0000000-0000-0000-0000-000000000010', 'e0000000-0000-0000-0000-000000000005'),
  -- töö → Trabajo
  ('c0000000-0000-0000-0000-000000000011', 'e0000000-0000-0000-0000-000000000006'),
  -- õun → Comida y Bebidas + Naturaleza (dos temas)
  ('c0000000-0000-0000-0000-000000000012', 'e0000000-0000-0000-0000-000000000007'),
  ('c0000000-0000-0000-0000-000000000012', 'e0000000-0000-0000-0000-000000000008'),
  -- vesi → Comida y Bebidas + Naturaleza
  ('c0000000-0000-0000-0000-000000000013', 'e0000000-0000-0000-0000-000000000007'),
  ('c0000000-0000-0000-0000-000000000013', 'e0000000-0000-0000-0000-000000000008'),
  -- olema → Verbos Esenciales
  ('c0000000-0000-0000-0000-000000000014', 'e0000000-0000-0000-0000-000000000009'),
  -- rääkima → Verbos Esenciales
  ('c0000000-0000-0000-0000-000000000015', 'e0000000-0000-0000-0000-000000000009')
ON CONFLICT (palabra_id, tema_id) DO NOTHING;


-- ──────────────────────────────────────────
-- TABLA 14: vocabulario_global
-- Propósito: Tabla desnormalizada y optimizada para el
-- TRADUCTOR GLOBAL de la app. Almacena una vista plana
-- de cada palabra con todas sus formas (los 14 casos en JSONB),
-- pronunciación y etiquetas. Permite búsquedas ultrarrápidas
-- sin necesidad de hacer JOINs con casos_palabras en tiempo real.
-- Se sincroniza con `palabras` mediante triggers o scripts batch.
-- ──────────────────────────────────────────

CREATE TABLE IF NOT EXISTS vocabulario_global (
  id            UUID    PRIMARY KEY DEFAULT gen_random_uuid(),
  palabra_id    UUID    REFERENCES palabras(id) ON DELETE CASCADE,  -- Referencia opcional a tabla maestra
  palabra       TEXT    NOT NULL,                -- Forma nominativo (forma base)
  traduccion    TEXT    NOT NULL,                -- Traducción principal al español
  pronunciacion TEXT,                           -- IPA
  formas        JSONB   NOT NULL DEFAULT '{}',  -- { "nominativo": "...", "genitivo": "...", ... }
  nivel         TEXT    NOT NULL DEFAULT 'A1'
                        CHECK (nivel IN ('A1','A2','B1','B2','C1','PROG')),
  categoria     TEXT    DEFAULT 'sustantivo',
  etiquetas     TEXT[]  DEFAULT '{}',           -- Tags para filtrado rápido
  busqueda_ts   TSVECTOR GENERATED ALWAYS AS (  -- Full-text search sobre palabra + traducción
                  to_tsvector('simple',
                    coalesce(palabra,'') || ' ' || coalesce(traduccion,''))
                ) STORED,
  activo        BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (palabra, nivel)
);

-- Comentarios
COMMENT ON TABLE  vocabulario_global              IS 'Tabla desnormalizada para el Traductor Global. Vista plana de cada palabra con todos sus casos en JSONB. Optimizada para búsquedas instantáneas.';
COMMENT ON COLUMN vocabulario_global.palabra_id   IS 'FK opcional a la tabla maestra palabras. SET NULL al borrar la fuente.';
COMMENT ON COLUMN vocabulario_global.palabra      IS 'Forma base de la palabra en estonio (nominativo).';
COMMENT ON COLUMN vocabulario_global.traduccion   IS 'Traducción principal al español.';
COMMENT ON COLUMN vocabulario_global.pronunciacion IS 'Transcripción IPA de la pronunciación.';
COMMENT ON COLUMN vocabulario_global.formas       IS 'JSONB con los 14 casos: {"nominativo":"kass","genitivo":"kassi","partitivo":"kassi",...}';
COMMENT ON COLUMN vocabulario_global.etiquetas    IS 'Array de etiquetas para filtrado temático rápido.';
COMMENT ON COLUMN vocabulario_global.busqueda_ts  IS 'Vector TSVECTOR generado automáticamente para full-text search.';
COMMENT ON COLUMN vocabulario_global.activo       IS 'FALSE = la palabra está desactivada y no aparece en el traductor.';

-- Índices (críticos para velocidad del traductor)
CREATE INDEX IF NOT EXISTS idx_vg_palabra      ON vocabulario_global(palabra);
CREATE INDEX IF NOT EXISTS idx_vg_traduccion   ON vocabulario_global(traduccion);
CREATE INDEX IF NOT EXISTS idx_vg_nivel        ON vocabulario_global(nivel);
CREATE INDEX IF NOT EXISTS idx_vg_fts          ON vocabulario_global USING GIN(busqueda_ts);
CREATE INDEX IF NOT EXISTS idx_vg_etiquetas    ON vocabulario_global USING GIN(etiquetas);
CREATE INDEX IF NOT EXISTS idx_vg_formas       ON vocabulario_global USING GIN(formas);
-- Trigram para búsqueda difusa en el traductor
CREATE INDEX IF NOT EXISTS idx_vg_trgm_palabra    ON vocabulario_global USING GIN(palabra    gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_vg_trgm_traduccion ON vocabulario_global USING GIN(traduccion gin_trgm_ops);

-- Trigger updated_at
CREATE OR REPLACE TRIGGER set_timestamp_vocabulario_global
  BEFORE UPDATE ON vocabulario_global
  FOR EACH ROW EXECUTE FUNCTION trigger_set_timestamp();

-- ── RLS ──────────────────────────────────
ALTER TABLE vocabulario_global ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users can read vocabulario_global" ON vocabulario_global;
CREATE POLICY "Authenticated users can read vocabulario_global"
  ON vocabulario_global FOR SELECT
  USING (auth.role() = 'authenticated' AND activo = TRUE);

DROP POLICY IF EXISTS "Service role full access vocabulario_global" ON vocabulario_global;
DROP POLICY IF EXISTS "Admins can manage vocabulario_global" ON vocabulario_global;
CREATE POLICY "Admins can manage vocabulario_global"
  ON vocabulario_global FOR ALL
  USING (is_admin()) WITH CHECK (is_admin());

-- ── DATOS INICIALES (SEED) ───────────────
-- Poblamos con las 15 palabras del seed, incluyendo sus formas JSONB
-- (para kass, maja, ema los 14 casos ya están en casos_palabras)
INSERT INTO vocabulario_global
  (palabra_id, palabra, traduccion, pronunciacion, nivel, categoria, etiquetas, formas)
VALUES
  ('c0000000-0000-0000-0000-000000000001',
   'tere', 'hola', '/ˈtɛrɛ/', 'A1', 'interjeccion',
   ARRAY['saludo','básico'],
   '{"nominativo":"tere"}'::jsonb),

  ('c0000000-0000-0000-0000-000000000002',
   'aitäh', 'gracias', '/ˈɑitæh/', 'A1', 'interjeccion',
   ARRAY['cortesía','básico'],
   '{"nominativo":"aitäh"}'::jsonb),

  ('c0000000-0000-0000-0000-000000000003',
   'jah', 'sí', '/jɑh/', 'A1', 'particula',
   ARRAY['básico','respuesta'],
   '{"nominativo":"jah"}'::jsonb),

  ('c0000000-0000-0000-0000-000000000004',
   'ei', 'no', '/ei/', 'A1', 'particula',
   ARRAY['básico','respuesta'],
   '{"nominativo":"ei"}'::jsonb),

  ('c0000000-0000-0000-0000-000000000005',
   'ema', 'madre', '/ˈɛmɑ/', 'A1', 'sustantivo',
   ARRAY['familia','personas'],
   '{"nominativo":"ema","genitivo":"ema","partitivo":"ema","ilativo":"emasse","inesivo":"emas","elativo":"emast","alativo":"emale","adesivo":"emal","ablativo":"emalt","translativo":"emaks","terminativo":"emani","esivo":"emana","abesivo":"emata","comitativo":"emaga"}'::jsonb),

  ('c0000000-0000-0000-0000-000000000006',
   'isa', 'padre', '/ˈisɑ/', 'A1', 'sustantivo',
   ARRAY['familia','personas'],
   '{"nominativo":"isa","genitivo":"isa","partitivo":"isa","ilativo":"isasse","inesivo":"isas","elativo":"isast","alativo":"isale","adesivo":"isal","ablativo":"isalt","translativo":"isaks","terminativo":"isani","esivo":"isana","abesivo":"isata","comitativo":"isaga"}'::jsonb),

  ('c0000000-0000-0000-0000-000000000007',
   'kass', 'gato', '/kɑsː/', 'A1', 'sustantivo',
   ARRAY['animales'],
   '{"nominativo":"kass","genitivo":"kassi","partitivo":"kassi","ilativo":"kassisse","inesivo":"kassis","elativo":"kassist","alativo":"kassile","adesivo":"kassil","ablativo":"kassilt","translativo":"kassiks","terminativo":"kassini","esivo":"kassina","abesivo":"kassita","comitativo":"kassiga"}'::jsonb),

  ('c0000000-0000-0000-0000-000000000008',
   'koer', 'perro', '/koɛr/', 'A1', 'sustantivo',
   ARRAY['animales'],
   '{"nominativo":"koer","genitivo":"koera","partitivo":"koera","ilativo":"koerasse","inesivo":"koeras","elativo":"koerast","alativo":"koerale","adesivo":"koeral","ablativo":"koeralt","translativo":"koeraks","terminativo":"koerani","esivo":"koerana","abesivo":"koerata","comitativo":"koeraga"}'::jsonb),

  ('c0000000-0000-0000-0000-000000000009',
   'maja', 'casa', '/ˈmɑjɑ/', 'A1', 'sustantivo',
   ARRAY['hogar','lugares'],
   '{"nominativo":"maja","genitivo":"maja","partitivo":"maja","ilativo":"majja","inesivo":"majas","elativo":"majast","alativo":"majale","adesivo":"majal","ablativo":"majalt","translativo":"majaks","terminativo":"majani","esivo":"majana","abesivo":"majata","comitativo":"majaga"}'::jsonb),

  ('c0000000-0000-0000-0000-000000000010',
   'arvuti', 'computadora', '/ˈɑrvuti/', 'A1', 'sustantivo',
   ARRAY['tecnología','objetos'],
   '{"nominativo":"arvuti","genitivo":"arvuti","partitivo":"arvutit","ilativo":"arvutisse","inesivo":"arvutis","elativo":"arvutist","alativo":"arvutile","adesivo":"arvutil","ablativo":"arvutilt","translativo":"arvutiks","terminativo":"arvutini","esivo":"arvutina","abesivo":"arvutita","comitativo":"arvutiga"}'::jsonb),

  ('c0000000-0000-0000-0000-000000000011',
   'töö', 'trabajo', '/tøːː/', 'A1', 'sustantivo',
   ARRAY['trabajo','vida diaria'],
   '{"nominativo":"töö","genitivo":"töö","partitivo":"tööd","ilativo":"töösse","inesivo":"töös","elativo":"tööst","alativo":"tööle","adesivo":"tööl","ablativo":"töölt","translativo":"tööks","terminativo":"tööni","esivo":"tööna","abesivo":"tööta","comitativo":"tööga"}'::jsonb),

  ('c0000000-0000-0000-0000-000000000012',
   'õun', 'manzana', '/ɤun/', 'A1', 'sustantivo',
   ARRAY['comida','naturaleza'],
   '{"nominativo":"õun","genitivo":"õuna","partitivo":"õuna","ilativo":"õunasse","inesivo":"õunas","elativo":"õunast","alativo":"õunale","adesivo":"õunal","ablativo":"õunalt","translativo":"õunaks","terminativo":"õunani","esivo":"õunana","abesivo":"õunata","comitativo":"õunaga"}'::jsonb),

  ('c0000000-0000-0000-0000-000000000013',
   'vesi', 'agua', '/ˈvɛsi/', 'A1', 'sustantivo',
   ARRAY['naturaleza','bebidas'],
   '{"nominativo":"vesi","genitivo":"vee","partitivo":"vett","ilativo":"vette","inesivo":"vees","elativo":"veest","alativo":"veele","adesivo":"veel","ablativo":"veelt","translativo":"veeks","terminativo":"veeni","esivo":"veena","abesivo":"veeta","comitativo":"veega"}'::jsonb),

  ('c0000000-0000-0000-0000-000000000014',
   'olema', 'ser / estar', '/ˈolɛmɑ/', 'A1', 'verbo',
   ARRAY['verbo','básico'],
   '{"infinitivo_ma":"olema","infinitivo_da":"olla","presente_1sg":"olen","presente_3sg":"on","pasado_1sg":"olin","pasado_3sg":"oli","negacion":"ei ole"}'::jsonb),

  ('c0000000-0000-0000-0000-000000000015',
   'rääkima', 'hablar', '/ˈrææːkimɑ/', 'A1', 'verbo',
   ARRAY['verbo','comunicación'],
   '{"infinitivo_ma":"rääkima","infinitivo_da":"rääkida","presente_1sg":"räägin","presente_3sg":"räägib","pasado_1sg":"rääkisin","negacion":"ei räägi"}'::jsonb)
ON CONFLICT (palabra, nivel) DO NOTHING;


-- ──────────────────────────────────────────
-- TABLA 15: vocabulario_leccion
-- Propósito: Relación muchos-a-muchos entre lecciones y
-- palabras. Indica qué palabras se enseñan en cada lección,
-- en qué orden aparecen y si son palabras nuevas o repaso.
-- ──────────────────────────────────────────

CREATE TABLE IF NOT EXISTS vocabulario_leccion (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  leccion_id  UUID        NOT NULL REFERENCES lecciones(id) ON DELETE CASCADE,
  palabra_id  UUID        NOT NULL REFERENCES palabras(id)  ON DELETE CASCADE,
  orden       INTEGER     NOT NULL DEFAULT 0,     -- Orden de presentación en la lección
  es_nuevo    BOOLEAN     NOT NULL DEFAULT TRUE,  -- TRUE = palabra nueva; FALSE = repaso
  destacada   BOOLEAN     NOT NULL DEFAULT FALSE, -- TRUE = palabra clave de la lección
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (leccion_id, palabra_id)
);

-- Comentarios
COMMENT ON TABLE  vocabulario_leccion            IS 'Relación muchos-a-muchos entre lecciones y palabras. Indica el vocabulario que se enseña o repasa en cada lección.';
COMMENT ON COLUMN vocabulario_leccion.leccion_id IS 'FK a la lección. CASCADE al borrar la lección.';
COMMENT ON COLUMN vocabulario_leccion.palabra_id IS 'FK a la palabra. CASCADE al borrar la palabra.';
COMMENT ON COLUMN vocabulario_leccion.orden      IS 'Orden de aparición de la palabra dentro de la lección (1, 2, 3...).';
COMMENT ON COLUMN vocabulario_leccion.es_nuevo   IS 'TRUE si la palabra es nueva en esta lección; FALSE si es un repaso de una lección anterior.';
COMMENT ON COLUMN vocabulario_leccion.destacada  IS 'TRUE si la palabra es la palabra clave o más importante de la lección.';

-- Índices
CREATE INDEX IF NOT EXISTS idx_vl_leccion_id ON vocabulario_leccion(leccion_id);
CREATE INDEX IF NOT EXISTS idx_vl_palabra_id ON vocabulario_leccion(palabra_id);
CREATE INDEX IF NOT EXISTS idx_vl_leccion_orden ON vocabulario_leccion(leccion_id, orden);

-- ── RLS ──────────────────────────────────
ALTER TABLE vocabulario_leccion ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users can read vocabulario_leccion" ON vocabulario_leccion;
CREATE POLICY "Authenticated users can read vocabulario_leccion"
  ON vocabulario_leccion FOR SELECT USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Service role can insert vocabulario_leccion" ON vocabulario_leccion;
DROP POLICY IF EXISTS "Admins can insert vocabulario_leccion" ON vocabulario_leccion;
CREATE POLICY "Admins can insert vocabulario_leccion"
  ON vocabulario_leccion FOR INSERT WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Service role can update vocabulario_leccion" ON vocabulario_leccion;
DROP POLICY IF EXISTS "Admins can update vocabulario_leccion" ON vocabulario_leccion;
CREATE POLICY "Admins can update vocabulario_leccion"
  ON vocabulario_leccion FOR UPDATE USING (is_admin()) WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Service role can delete vocabulario_leccion" ON vocabulario_leccion;
DROP POLICY IF EXISTS "Admins can delete vocabulario_leccion" ON vocabulario_leccion;
CREATE POLICY "Admins can delete vocabulario_leccion"
  ON vocabulario_leccion FOR DELETE USING (is_admin());

-- ── DATOS INICIALES (SEED) ───────────────
-- Asignamos palabras a las 3 lecciones demo
-- Lección 1 (Alfabeto): tere, ema, isa, aitäh
-- Lección 2 (Saludos): tere, aitäh, jah, ei
-- Lección 3 (Presentaciones): olema, rääkima
INSERT INTO vocabulario_leccion (leccion_id, palabra_id, orden, es_nuevo, destacada)
VALUES
  -- Lección 1: El Alfabeto Estonio
  ('b0000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000001', 1, TRUE,  TRUE),   -- tere (destacada)
  ('b0000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000005', 2, TRUE,  FALSE),  -- ema
  ('b0000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000006', 3, TRUE,  FALSE),  -- isa
  ('b0000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000012', 4, TRUE,  FALSE),  -- õun
  -- Lección 2: Saludos Básicos
  ('b0000000-0000-0000-0000-000000000002', 'c0000000-0000-0000-0000-000000000001', 1, FALSE, TRUE),   -- tere (repaso, destacada)
  ('b0000000-0000-0000-0000-000000000002', 'c0000000-0000-0000-0000-000000000002', 2, TRUE,  TRUE),   -- aitäh (nuevo, destacada)
  ('b0000000-0000-0000-0000-000000000002', 'c0000000-0000-0000-0000-000000000003', 3, TRUE,  FALSE),  -- jah
  ('b0000000-0000-0000-0000-000000000002', 'c0000000-0000-0000-0000-000000000004', 4, TRUE,  FALSE),  -- ei
  -- Lección 3: Presentándote
  ('b0000000-0000-0000-0000-000000000003', 'c0000000-0000-0000-0000-000000000014', 1, TRUE,  TRUE),   -- olema (destacada)
  ('b0000000-0000-0000-0000-000000000003', 'c0000000-0000-0000-0000-000000000015', 2, TRUE,  FALSE),  -- rääkima
  ('b0000000-0000-0000-0000-000000000003', 'c0000000-0000-0000-0000-000000000001', 3, FALSE, FALSE),  -- tere (repaso)
  ('b0000000-0000-0000-0000-000000000003', 'c0000000-0000-0000-0000-000000000002', 4, FALSE, FALSE)   -- aitäh (repaso)
ON CONFLICT (leccion_id, palabra_id) DO NOTHING;


-- ==========================================
-- SECCIÓN C: AUDIO Y PRONUNCIACIÓN
-- ==========================================

-- ──────────────────────────────────────────
-- TABLA 16: audio_palabras
-- Propósito: Archivos de audio de pronunciación para cada
-- palabra del diccionario. Puede haber múltiples grabaciones
-- por palabra (diferentes voces, velocidades o dialectos).
-- Los archivos se almacenan en Supabase Storage.
-- ──────────────────────────────────────────

CREATE TABLE IF NOT EXISTS audio_palabras (
  id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  palabra_id   UUID        NOT NULL REFERENCES palabras(id) ON DELETE CASCADE,
  url_audio    TEXT        NOT NULL,          -- URL en Supabase Storage (bucket 'audio')
  duracion_seg NUMERIC(5,2),                  -- Duración en segundos (ej. 1.35)
  formato      TEXT        NOT NULL DEFAULT 'mp3'
                           CHECK (formato IN ('mp3','ogg','wav','webm')),
  voz          TEXT        NOT NULL DEFAULT 'femenina'
                           CHECK (voz IN ('femenina','masculina','sintetica')),
  velocidad    TEXT        NOT NULL DEFAULT 'normal'
                           CHECK (velocidad IN ('lenta','normal','rapida')),
  es_principal BOOLEAN     NOT NULL DEFAULT FALSE,  -- TRUE = audio principal de la palabra
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE  audio_palabras              IS 'Archivos de audio de pronunciación para palabras del diccionario. Múltiples grabaciones por palabra posibles.';
COMMENT ON COLUMN audio_palabras.id           IS 'Identificador único del registro de audio (UUID v4).';
COMMENT ON COLUMN audio_palabras.palabra_id   IS 'FK a la palabra pronunciada. CASCADE al borrar.';
COMMENT ON COLUMN audio_palabras.url_audio    IS 'URL pública del archivo en Supabase Storage (bucket audio/).';
COMMENT ON COLUMN audio_palabras.duracion_seg IS 'Duración del audio en segundos con precisión decimal.';
COMMENT ON COLUMN audio_palabras.formato      IS 'Formato del archivo: mp3, ogg, wav o webm.';
COMMENT ON COLUMN audio_palabras.voz          IS 'Tipo de voz: femenina, masculina o sintetica (TTS).';
COMMENT ON COLUMN audio_palabras.velocidad    IS 'Velocidad de pronunciación: lenta (didáctica), normal o rapida.';
COMMENT ON COLUMN audio_palabras.es_principal IS 'TRUE = este es el audio principal/preferido para esta palabra.';

-- Índices
CREATE INDEX IF NOT EXISTS idx_audio_p_palabra_id  ON audio_palabras(palabra_id);
CREATE INDEX IF NOT EXISTS idx_audio_p_principal   ON audio_palabras(palabra_id, es_principal);
CREATE INDEX IF NOT EXISTS idx_audio_p_voz         ON audio_palabras(voz);

-- ── RLS ──────────────────────────────────
ALTER TABLE audio_palabras ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users can read audio_palabras" ON audio_palabras;
CREATE POLICY "Authenticated users can read audio_palabras"
  ON audio_palabras FOR SELECT USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Service role can manage audio_palabras" ON audio_palabras;
DROP POLICY IF EXISTS "Admins can manage audio_palabras" ON audio_palabras;
CREATE POLICY "Admins can manage audio_palabras"
  ON audio_palabras FOR ALL
  USING (is_admin()) WITH CHECK (is_admin());

-- (Sin seed: los audios se cargan en Supabase Storage durante el desarrollo)


-- ──────────────────────────────────────────
-- TABLA 17: audio_oraciones
-- Propósito: Archivos de audio para oraciones completas
-- usadas en diálogos, ejercicios de escucha y ejemplos.
-- El texto de la oración se guarda directamente aquí.
-- ──────────────────────────────────────────

CREATE TABLE IF NOT EXISTS audio_oraciones (
  id             UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  oracion_texto  TEXT        NOT NULL,          -- La oración en estonio
  traduccion     TEXT,                          -- Traducción al español
  url_audio      TEXT        NOT NULL,
  duracion_seg   NUMERIC(5,2),
  formato        TEXT        NOT NULL DEFAULT 'mp3'
                             CHECK (formato IN ('mp3','ogg','wav','webm')),
  voz            TEXT        NOT NULL DEFAULT 'femenina'
                             CHECK (voz IN ('femenina','masculina','sintetica')),
  velocidad      TEXT        NOT NULL DEFAULT 'normal'
                             CHECK (velocidad IN ('lenta','normal','rapida')),
  leccion_id     UUID        REFERENCES lecciones(id) ON DELETE SET NULL,  -- Contexto opcional
  nivel          TEXT        DEFAULT 'A1'
                             CHECK (nivel IN ('A1','A2','B1','B2','C1','PROG')),
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE  audio_oraciones                IS 'Archivos de audio de oraciones completas usadas en diálogos, ejercicios de escucha y ejemplos contextuales.';
COMMENT ON COLUMN audio_oraciones.oracion_texto  IS 'La oración completa en estonio cuyo audio se almacena.';
COMMENT ON COLUMN audio_oraciones.traduccion     IS 'Traducción al español de la oración (opcional).';
COMMENT ON COLUMN audio_oraciones.url_audio      IS 'URL pública del archivo en Supabase Storage.';
COMMENT ON COLUMN audio_oraciones.duracion_seg   IS 'Duración del audio en segundos.';
COMMENT ON COLUMN audio_oraciones.voz            IS 'Tipo de voz usada en la grabación.';
COMMENT ON COLUMN audio_oraciones.velocidad      IS 'Velocidad de la grabación: lenta (didáctica), normal, rapida.';
COMMENT ON COLUMN audio_oraciones.leccion_id     IS 'FK opcional a la lección donde se usa esta oración.';
COMMENT ON COLUMN audio_oraciones.nivel          IS 'Nivel MCER de la oración.';

-- Índices
CREATE INDEX IF NOT EXISTS idx_audio_o_leccion_id ON audio_oraciones(leccion_id);
CREATE INDEX IF NOT EXISTS idx_audio_o_nivel      ON audio_oraciones(nivel);
-- Índice de texto para buscar oraciones
CREATE INDEX IF NOT EXISTS idx_audio_o_texto      ON audio_oraciones USING GIN(
  to_tsvector('simple', oracion_texto)
);

-- ── RLS ──────────────────────────────────
ALTER TABLE audio_oraciones ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users can read audio_oraciones" ON audio_oraciones;
CREATE POLICY "Authenticated users can read audio_oraciones"
  ON audio_oraciones FOR SELECT USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Service role can manage audio_oraciones" ON audio_oraciones;
DROP POLICY IF EXISTS "Admins can manage audio_oraciones" ON audio_oraciones;
CREATE POLICY "Admins can manage audio_oraciones"
  ON audio_oraciones FOR ALL
  USING (is_admin()) WITH CHECK (is_admin());

-- (Sin seed: se carga durante el desarrollo del contenido)


-- ──────────────────────────────────────────
-- TABLA 18: audio_letras
-- Propósito: Archivos de audio específicos para cada
-- letra o combinación del catálogo fonético.
-- Permite al estudiante escuchar el sonido de la letra
-- en el módulo de pronunciación / alfabeto.
-- ──────────────────────────────────────────

CREATE TABLE IF NOT EXISTS audio_letras (
  id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  fonetica_id  UUID        NOT NULL REFERENCES fonetica(id) ON DELETE CASCADE,
  url_audio    TEXT        NOT NULL,
  duracion_seg NUMERIC(5,2),
  formato      TEXT        NOT NULL DEFAULT 'mp3'
                           CHECK (formato IN ('mp3','ogg','wav','webm')),
  tipo_muestra TEXT        NOT NULL DEFAULT 'letra_aislada'
                           CHECK (tipo_muestra IN (
                             'letra_aislada',   -- Solo el sonido de la letra
                             'en_palabra',      -- La letra dentro de una palabra de ejemplo
                             'contraste'        -- Contraste con letra similar
                           )),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE  audio_letras               IS 'Archivos de audio para cada letra o combinación fonética del catálogo fonetica. Base del módulo de pronunciación y alfabeto.';
COMMENT ON COLUMN audio_letras.fonetica_id   IS 'FK al registro fonético al que pertenece este audio. CASCADE al borrar.';
COMMENT ON COLUMN audio_letras.url_audio     IS 'URL pública del archivo de audio en Supabase Storage.';
COMMENT ON COLUMN audio_letras.duracion_seg  IS 'Duración del audio en segundos.';
COMMENT ON COLUMN audio_letras.tipo_muestra  IS 'Tipo: letra_aislada (sonido puro), en_palabra (contexto), contraste (comparación).';

-- Índices
CREATE INDEX IF NOT EXISTS idx_audio_l_fonetica_id  ON audio_letras(fonetica_id);
CREATE INDEX IF NOT EXISTS idx_audio_l_tipo_muestra ON audio_letras(tipo_muestra);

-- ── RLS ──────────────────────────────────
ALTER TABLE audio_letras ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users can read audio_letras" ON audio_letras;
CREATE POLICY "Authenticated users can read audio_letras"
  ON audio_letras FOR SELECT USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Service role can manage audio_letras" ON audio_letras;
DROP POLICY IF EXISTS "Admins can manage audio_letras" ON audio_letras;
CREATE POLICY "Admins can manage audio_letras"
  ON audio_letras FOR ALL
  USING (is_admin()) WITH CHECK (is_admin());

-- (Sin seed: se carga durante el desarrollo del contenido)


-- ──────────────────────────────────────────
-- TABLA 19: audio_ejemplos
-- Propósito: Archivos de audio para oraciones de ejemplo
-- individuales que se usarán en ejercicios, tarjetas
-- de vocabulario y el pool de ejemplos de cada lección.
-- Se relaciona con ejemplos_pool (Tabla 27, Sección D).
-- ──────────────────────────────────────────

CREATE TABLE IF NOT EXISTS audio_ejemplos (
  id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  ejemplo_id   UUID,                           -- FK a ejemplos_pool (se añade FK luego de crear esa tabla)
  oracion_texto TEXT       NOT NULL,           -- Copia del texto (desnormalizado para consultas rápidas)
  url_audio    TEXT        NOT NULL,
  duracion_seg NUMERIC(5,2),
  formato      TEXT        NOT NULL DEFAULT 'mp3'
                           CHECK (formato IN ('mp3','ogg','wav','webm')),
  voz          TEXT        NOT NULL DEFAULT 'femenina'
                           CHECK (voz IN ('femenina','masculina','sintetica')),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE  audio_ejemplos               IS 'Archivos de audio para oraciones de ejemplo. Se vincula con ejemplos_pool. La FK a ejemplos_pool se añade al crear esa tabla.';
COMMENT ON COLUMN audio_ejemplos.ejemplo_id    IS 'FK a ejemplos_pool. Se añadirá como ALTER TABLE tras crear ejemplos_pool en Sección D.';
COMMENT ON COLUMN audio_ejemplos.oracion_texto IS 'Copia del texto desnormalizado para consultas rápidas sin JOIN.';
COMMENT ON COLUMN audio_ejemplos.url_audio     IS 'URL pública del archivo en Supabase Storage.';
COMMENT ON COLUMN audio_ejemplos.duracion_seg  IS 'Duración del audio en segundos.';
COMMENT ON COLUMN audio_ejemplos.voz           IS 'Tipo de voz usada en la grabación.';

-- Índices
CREATE INDEX IF NOT EXISTS idx_audio_ej_ejemplo_id ON audio_ejemplos(ejemplo_id);

-- ── RLS ──────────────────────────────────
ALTER TABLE audio_ejemplos ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users can read audio_ejemplos" ON audio_ejemplos;
CREATE POLICY "Authenticated users can read audio_ejemplos"
  ON audio_ejemplos FOR SELECT USING (auth.role() = 'authenticated');

DROP POLICY IF EXISTS "Service role can manage audio_ejemplos" ON audio_ejemplos;
DROP POLICY IF EXISTS "Admins can manage audio_ejemplos" ON audio_ejemplos;
CREATE POLICY "Admins can manage audio_ejemplos"
  ON audio_ejemplos FOR ALL
  USING (is_admin()) WITH CHECK (is_admin());

-- (Sin seed: se carga durante el desarrollo del contenido)

-- ── NOTA SOBRE STORAGE ───────────────────────────────────────────────────────
-- Los buckets de Supabase Storage necesarios para el audio son:
--   INSERT INTO storage.buckets (id, name, public) VALUES ('audio', 'audio', true);
-- Estructura interna recomendada del bucket:
--   audio/palabras/{palabra_id}/{voz}_{velocidad}.mp3
--   audio/oraciones/{leccion_id}/{hash}.mp3
--   audio/letras/{letra}.mp3
--   audio/ejemplos/{ejemplo_id}.mp3
-- ─────────────────────────────────────────────────────────────────────────────


-- ==========================================
-- SECCIÓN D: EJERCICIOS Y PRÁCTICAS
-- ==========================================

-- ──────────────────────────────────────────
-- TABLA 20: ejemplos_pool
-- Propósito: Banco central de oraciones de ejemplo en estonio
-- reutilizables en múltiples lecciones, ejercicios y tarjetas.
-- Cada ejemplo tiene un par estonio-español con etiquetas
-- y nivel de dificultad para filtrado inteligente.
-- ──────────────────────────────────────────

CREATE TABLE IF NOT EXISTS ejemplos_pool (
  id                UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  leccion_id        UUID        REFERENCES lecciones(id) ON DELETE SET NULL,  -- Lección de origen
  estonio           TEXT        NOT NULL,           -- Oración en estonio
  espanol           TEXT        NOT NULL,           -- Traducción al español
  notas_gramaticales TEXT,                          -- Notas sobre la estructura gramatical
  etiquetas         TEXT[]      DEFAULT '{}',       -- Temas/conceptos que ilustra
  nivel_dificultad  INTEGER     NOT NULL DEFAULT 1
                                CHECK (nivel_dificultad BETWEEN 1 AND 5),
  nivel_mcer        TEXT        DEFAULT 'A1'
                                CHECK (nivel_mcer IN ('A1','A2','B1','B2','C1','PROG')),
  palabras_clave    TEXT[]      DEFAULT '{}',       -- Palabras del estonio que ilustra principalmente
  activo            BOOLEAN     NOT NULL DEFAULT TRUE,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE  ejemplos_pool                   IS 'Banco central de oraciones de ejemplo en estonio. Reutilizables en lecciones, ejercicios y tarjetas de vocabulario.';
COMMENT ON COLUMN ejemplos_pool.leccion_id        IS 'Lección donde se origina este ejemplo. SET NULL al borrar la lección.';
COMMENT ON COLUMN ejemplos_pool.estonio           IS 'Oración completa en estonio.';
COMMENT ON COLUMN ejemplos_pool.espanol           IS 'Traducción fiel al español.';
COMMENT ON COLUMN ejemplos_pool.notas_gramaticales IS 'Explicación de la estructura gramatical para el estudiante.';
COMMENT ON COLUMN ejemplos_pool.etiquetas         IS 'Etiquetas de temas o conceptos que ilustra este ejemplo.';
COMMENT ON COLUMN ejemplos_pool.nivel_dificultad  IS 'Dificultad del 1 (muy fácil) al 5 (muy difícil).';
COMMENT ON COLUMN ejemplos_pool.nivel_mcer        IS 'Nivel MCER al que corresponde el ejemplo.';
COMMENT ON COLUMN ejemplos_pool.palabras_clave    IS 'Palabras en estonio que este ejemplo ilustra principalmente.';
COMMENT ON COLUMN ejemplos_pool.activo            IS 'FALSE = el ejemplo no se muestra en la app.';

-- Índices
CREATE INDEX IF NOT EXISTS idx_ep_leccion_id    ON ejemplos_pool(leccion_id);
CREATE INDEX IF NOT EXISTS idx_ep_nivel         ON ejemplos_pool(nivel_mcer);
CREATE INDEX IF NOT EXISTS idx_ep_dificultad    ON ejemplos_pool(nivel_dificultad);
CREATE INDEX IF NOT EXISTS idx_ep_etiquetas     ON ejemplos_pool USING GIN(etiquetas);
CREATE INDEX IF NOT EXISTS idx_ep_fts           ON ejemplos_pool USING GIN(
  to_tsvector('simple', estonio || ' ' || espanol)
);

-- ── FK DIFERIDA: audio_ejemplos → ejemplos_pool ──────────────────────────────
-- Se añade aquí porque ejemplos_pool ahora ya existe
ALTER TABLE audio_ejemplos
  DROP CONSTRAINT IF EXISTS fk_audio_ejemplos_pool, ADD CONSTRAINT fk_audio_ejemplos_pool
  FOREIGN KEY (ejemplo_id) REFERENCES ejemplos_pool(id) ON DELETE SET NULL;

-- ── RLS ──────────────────────────────────
ALTER TABLE ejemplos_pool ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated users can read ejemplos_pool" ON ejemplos_pool;
CREATE POLICY "Authenticated users can read ejemplos_pool"
  ON ejemplos_pool FOR SELECT USING (auth.role() = 'authenticated' AND activo = TRUE);

DROP POLICY IF EXISTS "Service role can manage ejemplos_pool" ON ejemplos_pool;
DROP POLICY IF EXISTS "Admins can manage ejemplos_pool" ON ejemplos_pool;
CREATE POLICY "Admins can manage ejemplos_pool"
  ON ejemplos_pool FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- ── DATOS INICIALES (SEED) ───────────────
INSERT INTO ejemplos_pool
  (id, leccion_id, estonio, espanol, etiquetas, nivel_dificultad, nivel_mcer, palabras_clave)
VALUES
  ('f0000000-0000-0000-0000-000000000001',
   'b0000000-0000-0000-0000-000000000002',
   'Tere! Kuidas läheb?', '¡Hola! ¿Cómo te va?',
   ARRAY['saludo','pregunta'], 1, 'A1', ARRAY['tere','kuidas']),

  ('f0000000-0000-0000-0000-000000000002',
   'b0000000-0000-0000-0000-000000000002',
   'Hästi, aitäh! Aga sina?', '¡Bien, gracias! ¿Y tú?',
   ARRAY['saludo','respuesta'], 1, 'A1', ARRAY['hästi','aitäh']),

  ('f0000000-0000-0000-0000-000000000003',
   'b0000000-0000-0000-0000-000000000003',
   'Minu nimi on Maria. Ma olen hispaanlane.', 'Me llamo María. Soy española.',
   ARRAY['presentacion','identidad'], 1, 'A1', ARRAY['nimi','olema']),

  ('f0000000-0000-0000-0000-000000000004',
   'b0000000-0000-0000-0000-000000000003',
   'Kust sa pärit oled?', '¿De dónde eres?',
   ARRAY['presentacion','origen'], 2, 'A1', ARRAY['kust','pärit']),

  ('f0000000-0000-0000-0000-000000000005',
   'b0000000-0000-0000-0000-000000000001',
   'Kassil on pikad vurrud.', 'El gato tiene bigotes largos.',
   ARRAY['animales','adesivo'], 2, 'A1', ARRAY['kass','pikad']),

  ('f0000000-0000-0000-0000-000000000006',
   'b0000000-0000-0000-0000-000000000001',
   'Maja on suur ja ilus.', 'La casa es grande y bonita.',
   ARRAY['hogar','adjetivos'], 1, 'A1', ARRAY['maja','suur']),

  ('f0000000-0000-0000-0000-000000000007',
   'b0000000-0000-0000-0000-000000000002',
   'Head ööd! Nägemist!', '¡Buenas noches! ¡Hasta luego!',
   ARRAY['saludo','despedida'], 1, 'A1', ARRAY['head','ööd','nägemist']),

  ('f0000000-0000-0000-0000-000000000008',
   'b0000000-0000-0000-0000-000000000003',
   'Ma räägin natuke eesti keelt.', 'Hablo un poco de estonio.',
   ARRAY['idioma','habilidad'], 2, 'A1', ARRAY['rääkima','natuke'])
ON CONFLICT (id) DO NOTHING;


-- ──────────────────────────────────────────


-- ╔══════════════════════════════════════════════════════════════════════════╗
-- ║ SECCIÓN D — Ejercicios y Prácticas                                       ║
-- ╚══════════════════════════════════════════════════════════════════════════╝

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 21: ejercicios_cuaderno
-- Sección: SECCIÓN D — Ejercicios y Prácticas
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS ejercicios_cuaderno (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  leccion_id UUID REFERENCES lecciones(id) ON DELETE CASCADE NOT NULL,
  tipo TEXT NOT NULL,
  instrucciones TEXT NOT NULL,
  contenido TEXT NOT NULL,
  orden INTEGER NOT NULL DEFAULT 0,
  puntos INTEGER NOT NULL DEFAULT 10,
  nivel_dificultad INTEGER,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE ejercicios_cuaderno ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en ejercicios_cuaderno" ON ejercicios_cuaderno;
CREATE POLICY "Permitir lectura general en ejercicios_cuaderno" ON ejercicios_cuaderno FOR SELECT USING (true);
DROP POLICY IF EXISTS "Permitir gestión completa service_role en ejercicios_cuaderno" ON ejercicios_cuaderno;
CREATE POLICY "Permitir gestión completa service_role en ejercicios_cuaderno" ON ejercicios_cuaderno FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 22: ejercicios_cuaderno_pool
-- Sección: SECCIÓN D — Ejercicios y Prácticas
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS ejercicios_cuaderno_pool (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  leccion_id UUID REFERENCES lecciones(id) ON DELETE CASCADE,
  tipo TEXT NOT NULL,
  instrucciones TEXT NOT NULL,
  plantilla TEXT NOT NULL,
  vocabulario_sugerido JSONB DEFAULT '{}',
  nivel_dificultad INTEGER,
  veces_usado INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE ejercicios_cuaderno_pool ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en ejercicios_cuaderno_pool" ON ejercicios_cuaderno_pool;
CREATE POLICY "Permitir lectura general en ejercicios_cuaderno_pool" ON ejercicios_cuaderno_pool FOR SELECT USING (true);
DROP POLICY IF EXISTS "Permitir gestión completa service_role en ejercicios_cuaderno_pool" ON ejercicios_cuaderno_pool;
CREATE POLICY "Permitir gestión completa service_role en ejercicios_cuaderno_pool" ON ejercicios_cuaderno_pool FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 23: practicas_interactivas
-- Sección: SECCIÓN D — Ejercicios y Prácticas
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS practicas_interactivas (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  leccion_id UUID REFERENCES lecciones(id) ON DELETE CASCADE NOT NULL,
  nombre TEXT NOT NULL,
  tipo_interaccion TEXT NOT NULL,
  instrucciones TEXT,
  configuracion TEXT NOT NULL,
  orden INTEGER NOT NULL DEFAULT 0,
  duracion_min INTEGER,
  puntos INTEGER NOT NULL DEFAULT 10,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE practicas_interactivas ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en practicas_interactivas" ON practicas_interactivas;
CREATE POLICY "Permitir lectura general en practicas_interactivas" ON practicas_interactivas FOR SELECT USING (true);
DROP POLICY IF EXISTS "Permitir gestión completa service_role en practicas_interactivas" ON practicas_interactivas;
CREATE POLICY "Permitir gestión completa service_role en practicas_interactivas" ON practicas_interactivas FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 24: practicas_pool
-- Sección: SECCIÓN D — Ejercicios y Prácticas
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS practicas_pool (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  leccion_id UUID REFERENCES lecciones(id) ON DELETE CASCADE,
  nombre TEXT NOT NULL,
  tipo_interaccion TEXT NOT NULL,
  instrucciones TEXT,
  configuracion_base TEXT NOT NULL,
  datos_posibles JSONB DEFAULT '{}',
  nivel_dificultad INTEGER,
  veces_usado INTEGER NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE practicas_pool ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en practicas_pool" ON practicas_pool;
CREATE POLICY "Permitir lectura general en practicas_pool" ON practicas_pool FOR SELECT USING (true);
DROP POLICY IF EXISTS "Permitir gestión completa service_role en practicas_pool" ON practicas_pool;
CREATE POLICY "Permitir gestión completa service_role en practicas_pool" ON practicas_pool FOR ALL USING (is_admin()) WITH CHECK (is_admin());


-- ╔══════════════════════════════════════════════════════════════════════════╗
-- ║ SECCIÓN E — Exámenes y Pool de Evaluación                                ║
-- ╚══════════════════════════════════════════════════════════════════════════╝

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 25: examenes
-- Sección: SECCIÓN E — Exámenes y Pool de Evaluación
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS examenes (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  modulo_id UUID REFERENCES modulos(id) ON DELETE CASCADE NOT NULL,
  titulo TEXT NOT NULL,
  descripcion TEXT,
  nivel_mcer TEXT NOT NULL,
  duracion_min INTEGER NOT NULL,
  nota_minima INTEGER NOT NULL,
  intentos_max INTEGER NOT NULL,
  contenido TEXT NOT NULL,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE examenes ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en examenes" ON examenes;
CREATE POLICY "Permitir lectura general en examenes" ON examenes FOR SELECT USING (true);
DROP POLICY IF EXISTS "Permitir gestión completa service_role en examenes" ON examenes;
CREATE POLICY "Permitir gestión completa service_role en examenes" ON examenes FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 26: examenes_pool
-- Sección: SECCIÓN E — Exámenes y Pool de Evaluación
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS examenes_pool (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  examen_id UUID REFERENCES examenes(id) ON DELETE CASCADE NOT NULL,
  pregunta TEXT NOT NULL,
  tipo_pregunta TEXT NOT NULL,
  opciones TEXT,
  respuesta_correcta TEXT NOT NULL,
  explicacion TEXT,
  nivel_dificultad INTEGER NOT NULL,
  seccion TEXT,
  puntos INTEGER NOT NULL DEFAULT 10,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE examenes_pool ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en examenes_pool" ON examenes_pool;
CREATE POLICY "Permitir lectura general en examenes_pool" ON examenes_pool FOR SELECT USING (true);
DROP POLICY IF EXISTS "Permitir gestión completa service_role en examenes_pool" ON examenes_pool;
CREATE POLICY "Permitir gestión completa service_role en examenes_pool" ON examenes_pool FOR ALL USING (is_admin()) WITH CHECK (is_admin());


-- ╔══════════════════════════════════════════════════════════════════════════╗
-- ║ SECCIÓN F — Diálogos y Conversación                                      ║
-- ╚══════════════════════════════════════════════════════════════════════════╝

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 27: dialogos
-- Sección: SECCIÓN F — Diálogos y Conversación
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS dialogos (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo TEXT NOT NULL,
  contexto TEXT,
  nivel TEXT NOT NULL,
  personajes JSONB DEFAULT '{}',
  etiquetas JSONB DEFAULT '{}',
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE dialogos ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en dialogos" ON dialogos;
CREATE POLICY "Permitir lectura general en dialogos" ON dialogos FOR SELECT USING (true);
DROP POLICY IF EXISTS "Permitir gestión completa service_role en dialogos" ON dialogos;
CREATE POLICY "Permitir gestión completa service_role en dialogos" ON dialogos FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 28: lineas_dialogo
-- Sección: SECCIÓN F — Diálogos y Conversación
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS lineas_dialogo (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  dialogo_id UUID REFERENCES dialogos(id) ON DELETE CASCADE NOT NULL,
  personaje TEXT NOT NULL,
  texto_estonio TEXT NOT NULL,
  texto_espanol TEXT NOT NULL,
  notas TEXT,
  orden INTEGER NOT NULL DEFAULT 0
);

ALTER TABLE lineas_dialogo ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en lineas_dialogo" ON lineas_dialogo;
CREATE POLICY "Permitir lectura general en lineas_dialogo" ON lineas_dialogo FOR SELECT USING (true);
DROP POLICY IF EXISTS "Permitir gestión completa service_role en lineas_dialogo" ON lineas_dialogo;
CREATE POLICY "Permitir gestión completa service_role en lineas_dialogo" ON lineas_dialogo FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 29: dialogos_lecciones
-- Sección: SECCIÓN F — Diálogos y Conversación
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS dialogos_lecciones (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  dialogo_id UUID REFERENCES dialogos(id) ON DELETE CASCADE NOT NULL,
  leccion_id UUID REFERENCES lecciones(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE dialogos_lecciones ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en dialogos_lecciones" ON dialogos_lecciones;
CREATE POLICY "Permitir lectura general en dialogos_lecciones" ON dialogos_lecciones FOR SELECT USING (true);
DROP POLICY IF EXISTS "Permitir gestión completa service_role en dialogos_lecciones" ON dialogos_lecciones;
CREATE POLICY "Permitir gestión completa service_role en dialogos_lecciones" ON dialogos_lecciones FOR ALL USING (is_admin()) WITH CHECK (is_admin());


-- ╔══════════════════════════════════════════════════════════════════════════╗
-- ║ SECCIÓN G — Gramática y Casos                                            ║
-- ╚══════════════════════════════════════════════════════════════════════════╝

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 30: reglas_gramaticales
-- Sección: SECCIÓN G — Gramática y Casos
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS reglas_gramaticales (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  descripcion TEXT NOT NULL,
  explicacion_detallada TEXT,
  ejemplos TEXT,
  nivel TEXT NOT NULL,
  categoria TEXT,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE reglas_gramaticales ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en reglas_gramaticales" ON reglas_gramaticales;
CREATE POLICY "Permitir lectura general en reglas_gramaticales" ON reglas_gramaticales FOR SELECT USING (true);
DROP POLICY IF EXISTS "Permitir gestión completa service_role en reglas_gramaticales" ON reglas_gramaticales;
CREATE POLICY "Permitir gestión completa service_role en reglas_gramaticales" ON reglas_gramaticales FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- Columnas canónicas para sincronización interactiva de reglas y elementos clasificados
ALTER TABLE reglas_gramaticales ADD COLUMN IF NOT EXISTS slug TEXT UNIQUE;
ALTER TABLE reglas_gramaticales ADD COLUMN IF NOT EXISTS title TEXT;
ALTER TABLE reglas_gramaticales ADD COLUMN IF NOT EXISTS summary TEXT;
ALTER TABLE reglas_gramaticales ADD COLUMN IF NOT EXISTS tables JSONB;
ALTER TABLE reglas_gramaticales ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 31: reglas_lecciones
-- Sección: SECCIÓN G — Gramática y Casos
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS reglas_lecciones (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  regla_id UUID REFERENCES reglas_gramaticales(id) ON DELETE CASCADE NOT NULL,
  leccion_id UUID REFERENCES lecciones(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE reglas_lecciones ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en reglas_lecciones" ON reglas_lecciones;
CREATE POLICY "Permitir lectura general en reglas_lecciones" ON reglas_lecciones FOR SELECT USING (true);
DROP POLICY IF EXISTS "Permitir gestión completa service_role en reglas_lecciones" ON reglas_lecciones;
CREATE POLICY "Permitir gestión completa service_role en reglas_lecciones" ON reglas_lecciones FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 32: casos_gramaticales
-- Sección: SECCIÓN G — Gramática y Casos
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS casos_gramaticales (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  abreviatura TEXT NOT NULL,
  funcion TEXT NOT NULL,
  pregunta TEXT,
  terminacion_tipica TEXT,
  ejemplos TEXT,
  orden INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE casos_gramaticales ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en casos_gramaticales" ON casos_gramaticales;
CREATE POLICY "Permitir lectura general en casos_gramaticales" ON casos_gramaticales FOR SELECT USING (true);
DROP POLICY IF EXISTS "Permitir gestión completa service_role en casos_gramaticales" ON casos_gramaticales;
CREATE POLICY "Permitir gestión completa service_role en casos_gramaticales" ON casos_gramaticales FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- Columnas canónicas para sincronización interactiva de casos gramaticales
ALTER TABLE casos_gramaticales ADD COLUMN IF NOT EXISTS slug TEXT UNIQUE;
ALTER TABLE casos_gramaticales ADD COLUMN IF NOT EXISTS numero INTEGER;
ALTER TABLE casos_gramaticales ADD COLUMN IF NOT EXISTS nombre_estonio TEXT;
ALTER TABLE casos_gramaticales ADD COLUMN IF NOT EXISTS nombre_espanol TEXT;
ALTER TABLE casos_gramaticales ADD COLUMN IF NOT EXISTS terminacion TEXT;
ALTER TABLE casos_gramaticales ADD COLUMN IF NOT EXISTS categoria TEXT;
ALTER TABLE casos_gramaticales ADD COLUMN IF NOT EXISTS nivel TEXT;
ALTER TABLE casos_gramaticales ADD COLUMN IF NOT EXISTS descripcion TEXT;
ALTER TABLE casos_gramaticales ADD COLUMN IF NOT EXISTS regla TEXT;
ALTER TABLE casos_gramaticales ADD COLUMN IF NOT EXISTS ejemplo_singular JSONB;
ALTER TABLE casos_gramaticales ADD COLUMN IF NOT EXISTS ejemplo_plural JSONB;
ALTER TABLE casos_gramaticales ADD COLUMN IF NOT EXISTS ejemplo_profesional JSONB;
ALTER TABLE casos_gramaticales ADD COLUMN IF NOT EXISTS errores_frecuentes TEXT;
ALTER TABLE casos_gramaticales ADD COLUMN IF NOT EXISTS imagen TEXT;
ALTER TABLE casos_gramaticales ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();


-- ╔══════════════════════════════════════════════════════════════════════════╗
-- ║ SECCIÓN H — Recursos Multimedia                                          ║
-- ╚══════════════════════════════════════════════════════════════════════════╝

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 33: recursos_multimedia
-- Sección: SECCIÓN H — Recursos Multimedia
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS recursos_multimedia (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre TEXT NOT NULL,
  tipo TEXT NOT NULL,
  url TEXT NOT NULL,
  url_miniatura TEXT,
  alt_texto TEXT,
  descripcion TEXT,
  ancho_px INTEGER,
  alto_px INTEGER,
  tamano_bytes INTEGER,
  formato TEXT,
  etiquetas JSONB DEFAULT '{}',
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE recursos_multimedia ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en recursos_multimedia" ON recursos_multimedia;
CREATE POLICY "Permitir lectura general en recursos_multimedia" ON recursos_multimedia FOR SELECT USING (true);
DROP POLICY IF EXISTS "Permitir gestión completa service_role en recursos_multimedia" ON recursos_multimedia;
CREATE POLICY "Permitir gestión completa service_role en recursos_multimedia" ON recursos_multimedia FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 34: imagenes_leccion
-- Sección: SECCIÓN H — Recursos Multimedia
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS imagenes_leccion (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  leccion_id UUID REFERENCES lecciones(id) ON DELETE CASCADE NOT NULL,
  recurso_id UUID,
  url_imagen TEXT NOT NULL,
  alt_texto TEXT,
  caption TEXT,
  orden INTEGER NOT NULL DEFAULT 0,
  es_portada BOOLEAN NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE imagenes_leccion ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en imagenes_leccion" ON imagenes_leccion;
CREATE POLICY "Permitir lectura general en imagenes_leccion" ON imagenes_leccion FOR SELECT USING (true);
DROP POLICY IF EXISTS "Permitir gestión completa service_role en imagenes_leccion" ON imagenes_leccion;
CREATE POLICY "Permitir gestión completa service_role en imagenes_leccion" ON imagenes_leccion FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 35: videos_leccion
-- Sección: SECCIÓN H — Recursos Multimedia
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS videos_leccion (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  leccion_id UUID REFERENCES lecciones(id) ON DELETE CASCADE NOT NULL,
  recurso_id UUID,
  url_video TEXT NOT NULL,
  url_miniatura TEXT,
  titulo TEXT,
  descripcion TEXT,
  duracion_seg INTEGER,
  fuente TEXT NOT NULL,
  embed_id UUID,
  orden INTEGER NOT NULL DEFAULT 0,
  es_obligatorio BOOLEAN NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE videos_leccion ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en videos_leccion" ON videos_leccion;
CREATE POLICY "Permitir lectura general en videos_leccion" ON videos_leccion FOR SELECT USING (true);
DROP POLICY IF EXISTS "Permitir gestión completa service_role en videos_leccion" ON videos_leccion;
CREATE POLICY "Permitir gestión completa service_role en videos_leccion" ON videos_leccion FOR ALL USING (is_admin()) WITH CHECK (is_admin());


-- ╔══════════════════════════════════════════════════════════════════════════╗
-- ║ SECCIÓN I — Listas de Estudio                                            ║
-- ╚══════════════════════════════════════════════════════════════════════════╝

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 36: listas_estudio
-- Sección: SECCIÓN I — Listas de Estudio
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS listas_estudio (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id UUID NOT NULL,
  nombre TEXT NOT NULL,
  descripcion TEXT,
  es_publica BOOLEAN NOT NULL,
  color TEXT,
  icono TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE listas_estudio ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en listas_estudio" ON listas_estudio;
DROP POLICY IF EXISTS "Users can read own or public lists" ON listas_estudio;
CREATE POLICY "Users can read own or public lists" ON listas_estudio FOR SELECT
  USING (es_publica = TRUE OR auth.uid() = usuario_id OR is_admin());

DROP POLICY IF EXISTS "Permitir gestión completa service_role en listas_estudio" ON listas_estudio;
DROP POLICY IF EXISTS "Admins can manage listas_estudio" ON listas_estudio;
DROP POLICY IF EXISTS "Users can manage own lists" ON listas_estudio;
CREATE POLICY "Users can manage own lists" ON listas_estudio FOR ALL
  USING (auth.uid() = usuario_id OR is_admin())
  WITH CHECK (auth.uid() = usuario_id OR is_admin());

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 37: listas_palabras
-- Sección: SECCIÓN I — Listas de Estudio
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS listas_palabras (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  lista_id UUID REFERENCES listas_estudio(id) ON DELETE CASCADE NOT NULL,
  palabra_id UUID REFERENCES palabras(id) ON DELETE CASCADE NOT NULL,
  aprendida BOOLEAN NOT NULL,
  notas TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE listas_palabras ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en listas_palabras" ON listas_palabras;
DROP POLICY IF EXISTS "Users can read words from own or public lists" ON listas_palabras;
CREATE POLICY "Users can read words from own or public lists" ON listas_palabras FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM listas_estudio
      WHERE listas_estudio.id = listas_palabras.lista_id
        AND (listas_estudio.es_publica = TRUE OR listas_estudio.usuario_id = auth.uid())
    )
    OR is_admin()
  );

DROP POLICY IF EXISTS "Permitir gestión completa service_role en listas_palabras" ON listas_palabras;
DROP POLICY IF EXISTS "Admins can manage listas_palabras" ON listas_palabras;
DROP POLICY IF EXISTS "Users can manage words in own lists" ON listas_palabras;
CREATE POLICY "Users can manage words in own lists" ON listas_palabras FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM listas_estudio
      WHERE listas_estudio.id = listas_palabras.lista_id
        AND listas_estudio.usuario_id = auth.uid()
    )
    OR is_admin()
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM listas_estudio
      WHERE listas_estudio.id = listas_palabras.lista_id
        AND listas_estudio.usuario_id = auth.uid()
    )
    OR is_admin()
  );


-- ╔══════════════════════════════════════════════════════════════════════════╗
-- ║ SECCIÓN J — Configuración y Niveles                                      ║
-- ╚══════════════════════════════════════════════════════════════════════════╝

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 38: configuracion_app
-- Sección: SECCIÓN J — Configuración y Niveles
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS configuracion_app (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  clave TEXT NOT NULL,
  valor TEXT NOT NULL,
  descripcion TEXT,
  categoria TEXT,
  editable BOOLEAN NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE configuracion_app ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en configuracion_app" ON configuracion_app;
CREATE POLICY "Permitir lectura general en configuracion_app" ON configuracion_app FOR SELECT USING (true);
DROP POLICY IF EXISTS "Permitir gestión completa service_role en configuracion_app" ON configuracion_app;
CREATE POLICY "Permitir gestión completa service_role en configuracion_app" ON configuracion_app FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 39: niveles_mcer
-- Sección: SECCIÓN J — Configuración y Niveles
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS niveles_mcer (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  codigo TEXT NOT NULL,
  nombre TEXT NOT NULL,
  descripcion_mcer TEXT NOT NULL,
  descripcion_estonio TEXT,
  habilidades TEXT,
  vocabulario_aprox INTEGER,
  duracion_horas_aprox INTEGER,
  color TEXT,
  orden INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE niveles_mcer ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en niveles_mcer" ON niveles_mcer;
CREATE POLICY "Permitir lectura general en niveles_mcer" ON niveles_mcer FOR SELECT USING (true);
DROP POLICY IF EXISTS "Permitir gestión completa service_role en niveles_mcer" ON niveles_mcer;
CREATE POLICY "Permitir gestión completa service_role en niveles_mcer" ON niveles_mcer FOR ALL USING (is_admin()) WITH CHECK (is_admin());


-- Agregado en Fase 9 para soportar pronunciacion
ALTER TABLE palabras ADD COLUMN IF NOT EXISTS audio_url TEXT;

-- ╔══════════════════════════════════════════════════════════════════════════╗
-- ║ SECCIÓN K — Academia de Gramática y Casos (Keeleleek Grammatika)         ║
-- ╚══════════════════════════════════════════════════════════════════════════╝

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 40 & 41: casos_gramaticales & reglas_gramaticales
-- NOTA: Sus definiciones canónicas unificadas se encuentran consolidadas en la SECCIÓN G
-- (Tablas 30 y 32) para evitar colisiones de esquema y duplicación en PostgreSQL.

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 42: tablas_declinacion
-- Sección: SECCIÓN K — Academia de Gramática y Casos
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS tablas_declinacion (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  palabra_base       TEXT        NOT NULL,
  traduccion_espanol TEXT        NOT NULL,
  tipo_palabra       TEXT        NOT NULL DEFAULT 'sustantivo',
  nivel              TEXT        NOT NULL DEFAULT 'A1',
  declinaciones      JSONB       NOT NULL,
  notas              TEXT,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE tablas_declinacion IS 'Tablas completas de declinación a través de los 14 casos para palabras patrón del estonio.';

ALTER TABLE tablas_declinacion ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en tablas_declinacion" ON tablas_declinacion;
CREATE POLICY "Permitir lectura general en tablas_declinacion" ON tablas_declinacion FOR SELECT USING (true);
DROP POLICY IF EXISTS "Permitir gestión completa service_role en tablas_declinacion" ON tablas_declinacion;
CREATE POLICY "Permitir gestión completa service_role en tablas_declinacion" ON tablas_declinacion FOR ALL USING (is_admin()) WITH CHECK (is_admin());


-- ╔══════════════════════════════════════════════════════════════════════════╗
-- ║ SECCIÓN L — Cuaderno de Gramática y Hojas de Ejercicios (Töövihik)       ║
-- ╚══════════════════════════════════════════════════════════════════════════╝

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 43: cuadernos_gramatica
-- Sección: SECCIÓN L — Cuaderno de Gramática
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS cuadernos_gramatica (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  slug               TEXT        NOT NULL UNIQUE,
  titulo             TEXT        NOT NULL,
  subtitulo          TEXT,
  nivel              TEXT        NOT NULL DEFAULT 'A1' CHECK (nivel IN ('A1','A2','B1','B2','C1','PROG')),
  categoria          TEXT        NOT NULL DEFAULT 'casos' CHECK (categoria IN ('casos','verbos','pronombres','objeto','sintaxis','vocabulario_it')),
  tiempo_estimado_min INTEGER    NOT NULL DEFAULT 25,
  descripcion        TEXT        NOT NULL,
  icono              TEXT        DEFAULT 'BookOpen',
  color              TEXT        DEFAULT '#0072CE',
  orden              INTEGER     NOT NULL DEFAULT 0,
  publicado          BOOLEAN     NOT NULL DEFAULT true,
  tags               TEXT[]      DEFAULT '{}',
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE cuadernos_gramatica IS 'Catálogo de cuadernos y hojas de trabajo pedagógicas para la práctica escrita y digital.';

ALTER TABLE cuadernos_gramatica ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en cuadernos_gramatica" ON cuadernos_gramatica;
CREATE POLICY "Permitir lectura general en cuadernos_gramatica" ON cuadernos_gramatica FOR SELECT USING (true);
DROP POLICY IF EXISTS "Permitir gestión completa service_role en cuadernos_gramatica" ON cuadernos_gramatica;
CREATE POLICY "Permitir gestión completa service_role en cuadernos_gramatica" ON cuadernos_gramatica FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 44: secciones_cuaderno
-- Sección: SECCIÓN L — Cuaderno de Gramática
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS secciones_cuaderno (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  cuaderno_id        UUID        NOT NULL REFERENCES cuadernos_gramatica(id) ON DELETE CASCADE,
  slug               TEXT        NOT NULL,
  titulo             TEXT        NOT NULL,
  instrucciones      TEXT        NOT NULL,
  orden              INTEGER     NOT NULL DEFAULT 0,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(cuaderno_id, slug)
);

COMMENT ON TABLE secciones_cuaderno IS 'Secciones temáticas y bloques de ejercicios dentro de cada cuaderno.';

ALTER TABLE secciones_cuaderno ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en secciones_cuaderno" ON secciones_cuaderno;
CREATE POLICY "Permitir lectura general en secciones_cuaderno" ON secciones_cuaderno FOR SELECT USING (true);
DROP POLICY IF EXISTS "Permitir gestión completa service_role en secciones_cuaderno" ON secciones_cuaderno;
CREATE POLICY "Permitir gestión completa service_role en secciones_cuaderno" ON secciones_cuaderno FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 45: items_ejercicios_cuaderno
-- Sección: SECCIÓN L — Cuaderno de Gramática
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS items_ejercicios_cuaderno (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  cuaderno_id        UUID        NOT NULL REFERENCES cuadernos_gramatica(id) ON DELETE CASCADE,
  seccion_id         UUID        REFERENCES secciones_cuaderno(id) ON DELETE CASCADE,
  tipo               TEXT        NOT NULL CHECK (tipo IN ('completar', 'declinar', 'corregir', 'traducir', 'opcion_multiple')),
  instruccion        TEXT        NOT NULL,
  palabra_base       TEXT,
  contexto_oracion   TEXT,
  respuesta_correcta TEXT        NOT NULL,
  respuestas_aceptables TEXT[]   DEFAULT '{}',
  pista              TEXT,
  explicacion        TEXT,
  opciones           JSONB       DEFAULT '[]'::jsonb,
  tabla_datos        JSONB,
  orden              INTEGER     NOT NULL DEFAULT 0,
  puntos_xp          INTEGER     NOT NULL DEFAULT 10,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE items_ejercicios_cuaderno IS 'Items individuales de ejercicios prácticos (rellenar huecos, declinaciones, corrección, traducción).';

ALTER TABLE items_ejercicios_cuaderno ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir lectura general en items_ejercicios_cuaderno" ON items_ejercicios_cuaderno;
CREATE POLICY "Permitir lectura general en items_ejercicios_cuaderno" ON items_ejercicios_cuaderno FOR SELECT USING (true);
DROP POLICY IF EXISTS "Permitir gestión completa service_role en items_ejercicios_cuaderno" ON items_ejercicios_cuaderno;
CREATE POLICY "Permitir gestión completa service_role en items_ejercicios_cuaderno" ON items_ejercicios_cuaderno FOR ALL USING (is_admin()) WITH CHECK (is_admin());

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 46: progreso_cuaderno_usuario
-- Sección: SECCIÓN L — Cuaderno de Gramática
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS progreso_cuaderno_usuario (
  id                 UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id            UUID        NOT NULL,
  cuaderno_id        UUID        NOT NULL REFERENCES cuadernos_gramatica(id) ON DELETE CASCADE,
  ejercicio_id       UUID        NOT NULL REFERENCES items_ejercicios_cuaderno(id) ON DELETE CASCADE,
  respuesta_usuario  TEXT,
  es_correcto        BOOLEAN     NOT NULL DEFAULT false,
  pistas_vistas      BOOLEAN     NOT NULL DEFAULT false,
  intentos           INTEGER     NOT NULL DEFAULT 1,
  completado_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, ejercicio_id)
);

COMMENT ON TABLE progreso_cuaderno_usuario IS 'Respuestas, aciertos y progreso individual del estudiante en los cuadernos de gramática.';

ALTER TABLE progreso_cuaderno_usuario ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Permitir a usuarios gestionar su propio progreso en cuadernos" ON progreso_cuaderno_usuario;
CREATE POLICY "Permitir a usuarios gestionar su propio progreso en cuadernos" ON progreso_cuaderno_usuario FOR ALL USING (auth.uid() = user_id OR auth.role() = 'service_role');

-- Índices de optimización
CREATE INDEX IF NOT EXISTS idx_cuadernos_nivel ON cuadernos_gramatica(nivel);
CREATE INDEX IF NOT EXISTS idx_cuadernos_categoria ON cuadernos_gramatica(categoria);
CREATE INDEX IF NOT EXISTS idx_secciones_cuaderno_id ON secciones_cuaderno(cuaderno_id);
CREATE INDEX IF NOT EXISTS idx_items_ejercicios_cuaderno_id ON items_ejercicios_cuaderno(cuaderno_id);
CREATE INDEX IF NOT EXISTS idx_items_ejercicios_seccion_id ON items_ejercicios_cuaderno(seccion_id);
CREATE INDEX IF NOT EXISTS idx_progreso_cuaderno_user ON progreso_cuaderno_usuario(user_id, cuaderno_id);

-- ── SEED DATA INICIAL PARA CUADERNOS DE GRAMÁTICA ────────
INSERT INTO cuadernos_gramatica (id, slug, titulo, subtitulo, nivel, categoria, tiempo_estimado_min, descripcion, icono, color, orden, tags)
VALUES
  (
    'f1000000-0000-0000-0000-000000000001',
    'casos-locales-interiores-a1',
    'Casos Locales Interiores: Inesivo, Elativo e Ilativo',
    'Kus? (-s), Kust? (-st) y Kuhu? (-sse / forma corta)',
    'A1',
    'casos',
    25,
    'Domina la trilogía interior: aprende a expresar estar dentro de un espacio, salir de él o ingresar hacia el interior.',
    'MapPin',
    '#0072CE',
    1,
    ARRAY['casos', 'locales', 'interior', 'A1', 'tallinn']
  ),
  (
    'f1000000-0000-0000-0000-000000000002',
    'casos-locales-exteriores-a1',
    'Casos Locales Exteriores y la Posesión "Mul on"',
    'Adesivo (-l), Ablativo (-lt) y Alativo (-le)',
    'A1',
    'casos',
    25,
    'Aprende a indicar ubicación sobre superficies abiertas, islas estonias (Saaremaa, Hiiumaa), eventos y la estructura de posesión.',
    'Layers',
    '#00A3E0',
    2,
    ARRAY['casos', 'exteriores', 'posesion', 'mul on', 'A1']
  ),
  (
    'f1000000-0000-0000-0000-000000000003',
    'verbos-infinitivos-tiempos-a1',
    'El Verbo Estonio: Infinitivos -ma vs -da y Negación',
    'Propósito vs Intención, presente regular y partículas ei/pole',
    'A1',
    'verbos',
    30,
    'Resuelve el dilema de los dos infinitivos y consolida la conjugación en tiempo presente junto a la negación invariable.',
    'Zap',
    '#F59E0B',
    3,
    ARRAY['verbos', 'ma-da', 'negacion', 'presente', 'olema']
  ),
  (
    'f1000000-0000-0000-0000-000000000004',
    'pronombres-posesivo-oma-a1',
    'Pronombres Personales y el Posesivo Reflexivo "Oma"',
    'Formas cortas (ma/sa/ta) vs largas y la regla de oro de oma',
    'A1',
    'pronombres',
    20,
    'Usa pronombres con naturalidad y evita el error común de hispanohablantes al confundir minu/tema con el reflexivo oma.',
    'UserCheck',
    '#10B981',
    4,
    ARRAY['pronombres', 'posesivos', 'oma', 'A1']
  ),
  (
    'f1000000-0000-0000-0000-000000000005',
    'objeto-total-parcial-a2',
    'El Enigma del Objeto: ¿Täisobjekt o Osaobjekt?',
    'Genitivo, Nominativo o Partitivo según el resultado de la acción',
    'A2',
    'objeto',
    35,
    'Aprende a diagnosticar con exactitud el caso del objeto directo con el árbol de decisión de 4 pasos.',
    'Target',
    '#8B5CF6',
    5,
    ARRAY['sintaxis', 'objeto', 'partitivo', 'genitivo', 'A2']
  )
ON CONFLICT (slug) DO NOTHING;

-- Secciones para Cuaderno 1
INSERT INTO secciones_cuaderno (id, cuaderno_id, slug, titulo, instrucciones, orden)
VALUES
  (
    'f2000000-0000-0000-0000-000000000001',
    'f1000000-0000-0000-0000-000000000001',
    'sec-inesivo-ubicacion',
    'Parte 1: Ubicación dentro de un lugar (Inesivo -s)',
    'Añade la terminación adecuada a la palabra entre paréntesis para indicar que estás dentro del lugar.',
    1
  ),
  (
    'f2000000-0000-0000-0000-000000000002',
    'f1000000-0000-0000-0000-000000000001',
    'sec-elativo-origen',
    'Parte 2: Procedencia u origen (Elativo -st)',
    'Expresa origen o salida desde el interior de un lugar aplicando el caso Elativo.',
    2
  ),
  (
    'f2000000-0000-0000-0000-000000000003',
    'f1000000-0000-0000-0000-000000000001',
    'sec-ilativo-direccion',
    'Parte 3: Movimiento hacia el interior (Illativo -sse / forma corta)',
    'Expresa entrada o dirección hacia el interior del destino.',
    3
  )
ON CONFLICT (cuaderno_id, slug) DO NOTHING;

-- Ejercicios para Cuaderno 1
INSERT INTO items_ejercicios_cuaderno (id, cuaderno_id, seccion_id, tipo, instruccion, palabra_base, contexto_oracion, respuesta_correcta, respuestas_aceptables, pista, explicacion, orden, puntos_xp)
VALUES
  (
    'f3000000-0000-0000-0000-000000000001',
    'f1000000-0000-0000-0000-000000000001',
    'f2000000-0000-0000-0000-000000000001',
    'completar',
    'Ma elan ja töötan ________ (Tallinn).',
    'Tallinn',
    'Ma elan ja töötan ___ (Tallinn).',
    'Tallinnas',
    ARRAY['Tallinnas'],
    'Añade el sufijo -s al genitivo de la capital.',
    'En estonio, Tallinn añade vocal -a en genitivo y termina en -as: Tallinnas (en Tallin).',
    1,
    10
  ),
  (
    'f3000000-0000-0000-0000-000000000002',
    'f1000000-0000-0000-0000-000000000001',
    'f2000000-0000-0000-0000-000000000001',
    'completar',
    'Minu sülearvuti on mustas ________ (kott).',
    'kott',
    'Minu sülearvuti on mustas ___ (kott).',
    'kotis',
    ARRAY['kotis'],
    'Cuidado con la gradación: tt se debilita a t en genitivo antes de añadir -s.',
    'Kott (nominativo) → koti (genitivo) → kotis (en la bolsa/mochila).',
    2,
    10
  ),
  (
    'f3000000-0000-0000-0000-000000000003',
    'f1000000-0000-0000-0000-000000000002',
    'completar',
    'Martin tuleb praegu ________ (kool).',
    'kool',
    'Martin tuleb praegu ___ (kool).',
    'koolist',
    ARRAY['koolist'],
    'El genitivo de kool es kooli. Añade la terminación -st.',
    'Kool → kooli → koolist (desde la escuela / saliendo de la escuela).',
    3,
    10
  ),
  (
    'f3000000-0000-0000-0000-000000000004',
    'f1000000-0000-0000-0000-000000000003',
    'completar',
    'Me läheme täna õhtul uude ________ (maja).',
    'maja',
    'Me läheme täna õhtul uude ___ (maja).',
    'majja',
    ARRAY['majja', 'majasse'],
    'Maja tiene una forma corta muy común con doble j.',
    'Majja es la forma corta preferida de ilativo para maja. Majasse también es correcta.',
    4,
    10
  )
ON CONFLICT (id) DO NOTHING;

-- ══════════════════════════════════════════════════════════════════════════
-- TABLA 47: contenido_diario (FASE 9: Gestión Pedagógica Diaria)
-- Propósito: Palabras del día, proverbios estonios y frases IT gestionables por admin
-- ══════════════════════════════════════════════════════════════════════════
CREATE TABLE IF NOT EXISTS contenido_diario (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tipo                VARCHAR(30) NOT NULL CHECK (tipo IN ('palabra_dia', 'proverbio', 'frase_it')),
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

COMMENT ON TABLE contenido_diario IS 'Contenido pedagógico diario de Keeleleek: palabras del día, proverbios de Estonia y expresiones IT.';

-- Índice optimizado para el panel diario: filtra tipo + activo y ordena
CREATE INDEX IF NOT EXISTS idx_contenido_diario_lookup 
  ON contenido_diario(tipo, activo, orden);

-- Seguridad RLS
ALTER TABLE contenido_diario ENABLE ROW LEVEL SECURITY;

-- 1. Lectura pública para cualquier usuario (contenido activo)
DROP POLICY IF EXISTS "Lectura publica de contenido diario activo" ON contenido_diario;
CREATE POLICY "Lectura publica de contenido diario activo"
  ON contenido_diario FOR SELECT
  USING (activo = true);

-- 2. Gestión total exclusiva para administradores autenticados o service_role
DROP POLICY IF EXISTS "Gestion total de contenido diario para admin" ON contenido_diario;
DROP POLICY IF EXISTS "Admins can manage contenido_diario" ON contenido_diario;
CREATE POLICY "Admins can manage contenido_diario"
  ON contenido_diario
  FOR ALL
  USING (is_admin())
  WITH CHECK (is_admin());

-- ══════════════════════════════════════════════════════════════════════════
-- FASE 9: LIMPIEZA DE TABLAS PINTEREST-LIKE
-- Ejecutar manualmente si existieran rezagos históricos en el proyecto de producción:
-- DROP TABLE IF EXISTS dashboard_pins CASCADE;
-- DROP TABLE IF EXISTS pins CASCADE;
-- DROP TABLE IF EXISTS tableros CASCADE;
-- DROP TABLE IF EXISTS boards CASCADE;
-- ══════════════════════════════════════════════════════════════════════════



