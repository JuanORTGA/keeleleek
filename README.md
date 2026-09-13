# Keeleleek - Llama del Idioma Estonio

Keeleleek es una plataforma web premium interactiva para aprender estonio, diseñada específicamente para ingenieros de software y profesionales del sector tecnológico. 

La aplicación combina un plan de estudios completo desde los niveles A1 hasta C1, complementado con un **Módulo Especializado de Informática y Programación** de 24 lecciones para dominar el estonio técnico.

---

## Características de la Aplicación

1. **Inspector Gramatical en Tiempo Real (RightPanel):** Depurador morfológico interactivo estilo consola de terminal que analiza el caso gramatical, raíz y traducción de cualquier término seleccionado.
2. **Estética de Terminal para Desarrolladores:** Tema oscuro especializado con tipografías `JetBrains Mono` y animaciones dinámicas creadas con `Framer Motion`.
3. **Abstracción de Almacenamiento Dual:** Soporta almacenamiento local en el navegador (`LocalStorage`) de forma automática en **Modo Demo**, o sincronización en tiempo real con **Supabase** (Auth y PostgreSQL) al configurar las variables de entorno.
4. **Base de Datos de Contenido Integrada:** Contiene 131 lecciones, 24 exámenes y 6 blogs que se inicializan mediante un script optimizado de Node.js.
5. **Reproducción de Pronunciación:** Integración nativa con la síntesis de voz del navegador (`Web Speech API`) adaptada al idioma estonio (`et-EE`).

---

## Requisitos Previos

Asegúrate de tener instalado en tu sistema:
- **Node.js** (versión v16 o superior)
- **NPM** (incluido en Node.js)

---

## Instrucciones de Instalación y Ejecución

1. **Clonar o copiar los archivos del proyecto** en tu directorio de trabajo.
2. **Abrir la consola en la raíz del proyecto** y ejecutar el instalador de dependencias:
   ```bash
   npm install
   ```
3. **Generar la base de datos de lecciones y blog:**
   ```bash
   npm run generate
   ```
   *Este paso creará dinámicamente los 131 archivos JSON correspondientes a las lecciones, los 24 exámenes por módulo y los 6 blogs multilingües en sus respectivos directorios.*
4. **Iniciar el servidor de desarrollo local:**
   ```bash
   npm run dev
   ```
5. **Abrir en el navegador:**
   La consola te proveerá el enlace local (por defecto `http://localhost:3000`). ¡La aplicación se iniciará de inmediato en **Modo Demo**!

---

## Integración con Supabase (Opcional)

Si deseas conectar la base de datos de producción:
1. Copia el archivo `.env.example` y renómbralo a `.env`.
2. Reemplaza las variables con las claves de tu proyecto en Supabase:
   ```env
   VITE_SUPABASE_URL=https://tu_proyecto_id.supabase.co
   VITE_SUPABASE_ANON_KEY=tu_clave_anon_secreta
   ```
3. Abre el SQL Editor en Supabase, copia el contenido del archivo `supabase/supabase.sql` del proyecto y presiona **Run** para crear todas las tablas, índices, políticas RLS y disparadores de sincronización.
4. Reinicia tu servidor local (`npm run dev`). La aplicación detectará automáticamente las variables y cambiará al modo de base de datos en la nube.
Contrase;a del Supabase del Proyecto: P6VskDbNQ5L1us2B