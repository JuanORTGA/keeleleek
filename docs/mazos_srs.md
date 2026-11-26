# Arquitectura de Mazos y Repetición Espaciada (SRS)

## 1. Visión General
Keeleleek utiliza un sistema de **Repetición Espaciada (Spaced Repetition System - SRS)** basado en una adaptación del algoritmo **SuperMemo SM-2**. El objetivo pedagógico es garantizar que las palabras aprendidas se transfieran de la memoria de trabajo a la memoria a largo plazo mediante intervalos calculados con precisión científica.

---

## 2. Esquema de Persistencia (`vocabulario_guardado`)

Toda palabra guardada por el usuario reside exclusivamente en la tabla `vocabulario_guardado` de Supabase:

| Columna | Tipo | Descripción |
|---|---|---|
| `id` | UUID | Identificador único de la palabra guardada. |
| `user_id` | UUID | Referencia al usuario en `auth.users`. |
| `palabra` | TEXT | Término en estonio (clave única por usuario). |
| `leccion_id` | TEXT / UUID | Lección de origen (opcional). |
| `intervalo_dias` | INTEGER | Días hasta el próximo repaso (por defecto 1). |
| `factor_facilidad`| FLOAT | Factor $EF$ de dificultad (por defecto 2.5, mínimo 1.3). |
| `repeticiones` | INTEGER | Veces consecutivas repasadas con éxito. |
| `proximo_repaso` | TIMESTAMPTZ | Fecha y hora exacta calculada para el siguiente repaso. |
| `estado` | TEXT | Estado del término (`nuevo`, `en_progreso`, `dominado`). |

### Algoritmo de Calificación SM-2:
El usuario evalúa su recuerdo con tres opciones tras voltear la tarjeta:
- **Difícil (Calificación 1-2)**: Reinicia las repeticiones a 0, intervalo fijado a 1 día, reduce el factor de facilidad $EF$.
- **Bien (Calificación 3-4)**: Incrementa repeticiones, calcula el nuevo intervalo ($I_n = I_{n-1} \times EF$).
- **Fácil (Calificación 5)**: Bonificación de intervalo multiplicador e incremento del factor $EF$.

---

## 3. Principio Inquebrantable: 14 Casos Database-First

### El Riesgo de la Generación Algorítmica Sintética
El idioma estonio cuenta con una característica morfológica crítica denominada **Gradación Consonántica (*astmevaheldus*)** y raíces históricas alternantes:
- *vesi* (agua) $\rightarrow$ Genitivo: *vee*, Ilesivo: *vette* (no *"vesisse"*).
- *kott* (bolsa) $\rightarrow$ Genitivo: *koti*, Ilesivo: *kotisse* (degradación $tt \rightarrow t$).
- *tuba* (habitación) $\rightarrow$ Genitivo: *toa*, Ilesivo: *tuppa* ($b \rightarrow \emptyset / pp$).

### Regla de Oro Implementada
1. `FlashcardDetail.jsx` consulta **estrictamente** la tabla `casos_palabras` en Supabase mediante el hook `useWordCasesQuery`.
2. **Bajo ninguna circunstancia** genera terminaciones sintéticas por concatenación de cadenas si una palabra no tiene casos registrados.
3. Si la base de datos no tiene casos cargados para esa palabra, muestra un estado visual nórdico digno:
   *"Los 14 casos gramaticales oficiales para este término se están indexando en la base de datos curricular."*
4. Si la base de datos contiene un subconjunto de casos (ej. 3 de 14), muestra exactamente esos casos verificados con un aviso pedagógico claro.

---

## 4. Componente `FlashcardDetail`

Ubicado en `src/components/FlashcardDetail.jsx`, ofrece al estudiante:
- **Cabecera Nórdica**: Término en estonio con tipografía destacada, categoría gramatical y nivel MCER.
- **Fonética y Audio**: Transcripción fonética IPA y botón de pronunciación nativa con Web Speech API (`et-EE`).
- **Tabla Morfológica de los 14 Casos**: Nombre oficial estonio (*Nimetav, Omastav, Osastav...*), pregunta clave (*Kes? Mis? Kelle? Mille?*), forma declinada y traducción funcional al español.
- **Botón Primario SRS**: Permite al estudiante agregar la palabra directamente a su cola de repaso espaciado con un solo clic.

---

## 5. Migración Idempotente desde el Legado Pinterest

Para usuarios con términos previamente guardados en versiones anteriores, el servicio `migrationService.js`:
- Detecta claves locales de pines legados (`keeleleek_saved_pins`).
- Filtra elementos mock o de prueba inicial.
- Inserta los términos reales en `vocabulario_guardado` con `ON CONFLICT (user_id, palabra) DO NOTHING` para evitar duplicidades.
- Marca la bandera `keeleleek_pins_migrated` para no volver a ejecutar la migración.

