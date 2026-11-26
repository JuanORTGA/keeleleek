-- ==============================================================================
-- MIGRACIÓN SUPABASE: MOTOR DE NOTIFICACIONES KEELELEEK
-- ==============================================================================
-- Esta migración crea la tabla oficial de notificaciones de usuario,
-- sus políticas de seguridad RLS y funciones para generar notificaciones del sistema.

-- 1. Tabla de Notificaciones
CREATE TABLE IF NOT EXISTS public.notificaciones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  tipo VARCHAR(50) NOT NULL DEFAULT 'sistema', -- 'srs', 'logro', 'leccion', 'sistema'
  titulo VARCHAR(255) NOT NULL,
  descripcion TEXT NOT NULL,
  tag VARCHAR(50) DEFAULT 'AVISO',
  accion_texto VARCHAR(100),
  accion_url VARCHAR(255),
  leida BOOLEAN NOT NULL DEFAULT FALSE,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Índices de rendimiento
CREATE INDEX IF NOT EXISTS idx_notificaciones_user_id ON public.notificaciones(user_id);
CREATE INDEX IF NOT EXISTS idx_notificaciones_created_at ON public.notificaciones(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_notificaciones_leida ON public.notificaciones(user_id, leida);

-- 3. Habilitar Row Level Security (RLS)
ALTER TABLE public.notificaciones ENABLE ROW LEVEL SECURITY;

-- 4. Políticas RLS: Cada usuario sólo lee, actualiza y elimina sus propias notificaciones
DROP POLICY IF EXISTS "Los usuarios pueden ver sus propias notificaciones" ON public.notificaciones;
CREATE POLICY "Los usuarios pueden ver sus propias notificaciones"
  ON public.notificaciones
  FOR SELECT
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Los usuarios pueden actualizar sus propias notificaciones" ON public.notificaciones;
CREATE POLICY "Los usuarios pueden actualizar sus propias notificaciones"
  ON public.notificaciones
  FOR UPDATE
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Los usuarios pueden eliminar sus propias notificaciones" ON public.notificaciones;
CREATE POLICY "Los usuarios pueden eliminar sus propias notificaciones"
  ON public.notificaciones
  FOR DELETE
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Los usuarios pueden insertar sus propias notificaciones" ON public.notificaciones;
CREATE POLICY "Los usuarios pueden insertar sus propias notificaciones"
  ON public.notificaciones
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 5. Función helper para insertar notificación a un usuario
CREATE OR REPLACE FUNCTION public.crear_notificacion(
  p_user_id UUID,
  p_tipo VARCHAR,
  p_titulo VARCHAR,
  p_descripcion TEXT,
  p_tag VARCHAR DEFAULT 'AVISO',
  p_accion_texto VARCHAR DEFAULT NULL,
  p_accion_url VARCHAR DEFAULT NULL
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_id UUID;
BEGIN
  INSERT INTO public.notificaciones (
    user_id,
    tipo,
    titulo,
    descripcion,
    tag,
    accion_texto,
    accion_url
  ) VALUES (
    p_user_id,
    p_tipo,
    p_titulo,
    p_descripcion,
    p_tag,
    p_accion_texto,
    p_accion_url
  ) RETURNING id INTO v_id;

  RETURN v_id;
END;
$$;

