# AGENTS.md — Reglas del proyecto Keeleleek

Este archivo es la constitución del proyecto. Cualquier agente (Gemini, Claude, Copilot, Cursor, Antigravity) debe leerlo al inicio de cada sesión y respetarlo sin excepción.

## 1. Invariantes (NUNCA violar)

- NO modificar archivos de estilo: `tailwind.config.*`, `src/index.css`, `src/styles/index.css`, `src/App.css`, variables de color, tokens de tema.
- NO modificar la paleta nórdica: `#0072CE` (azul báltico), `#002848` / `#111111` (carbón), `#FFFFFF` (blanco nieve).
- NO borrar, renombrar, reordenar ni alterar los módulos de `src/data/modulesData.js`. Los 13 módulos existentes son intocables.
- NO borrar lecciones, casos gramaticales, ejercicios, situaciones, cuadernos, minijuegos ni artículos del blog.
- NO tocar `supabase/supabase.sql` salvo que el prompt lo pida explícitamente y con whitelist específica.
- NO instalar dependencias nuevas sin autorización explícita.
- NO cambiar el stack (React 18 + Vite 5 + Tailwind v4 + Zustand + React Query + Supabase).

## 2. Fuente de verdad

- El código es la fuente de verdad. Si el README y el código discrepan, se corrige el README, nunca el código.
- Los datos reales viven en Supabase. No introducir mockups, fixtures de demo ni fallbacks a variables locales en runtime.

## 3. Alcance por tarea (whitelist)

- Cada prompt declara una lista blanca de archivos permitidos.
- Si la tarea requiere tocar un archivo fuera de la lista blanca, DETENTE y pregunta antes de actuar.
- Si el prompt es de documentación (`.md`, `.json` de datos), el diff en `src/pages`, `src/components`, `src/stores`, `supabase/` y `tailwind.config.*` debe ser CERO.

## 4. Protocolo de verificación obligatorio

Al terminar cualquier tarea, reportar en este orden:
1. Archivos creados (rutas completas).
2. Archivos modificados (rutas completas + resumen del cambio).
3. Archivos NO tocados (confirmación explícita de que estilos, módulos y lecciones quedaron intactos).
4. Diff de código: confirmar CERO cuando la tarea sea de documentación o datos.

## 5. Convenciones

- Documentación en español. Contenido pedagógico en estonio + español.
- Nombres de archivos y variables en inglés o estonio, según convención existente del repo.
- Commits pequeños y atómicos. Un prompt = un artefacto.

## 6. Protocolo de parada

Detente y pregunta si:
- La tarea no está clara o el prompt es ambiguo.
- Se requiere tocar un archivo fuera de la whitelist.
- Se detecta una contradicción entre el prompt y este contrato.
- Se va a eliminar o renombrar cualquier contenido existente.
