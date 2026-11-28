# CURRICULUM.md — Keeleleek
## Scope & Sequence Oficial (A1–C1 + IT)

**Versión:** 1.0  
**Última revisión:** 2026-11-28  
**Referencias Oficiales:**
- **HARNO** (*Haridus- ja Noorteamet*) / *Riiklik Tasemeeksam* (A1–C1).
- **EKK** (*Eesti Keele Instituut*) — Gramática descriptiva y léxico normativo.
- **CEFR Companion Volume (2020)** — Descriptores comunicativos (*Can-do statements*).
- **Eesti keele põhisõnavara sõnastik** (~5.000 lemas básicos).
- **Eesti keele sagedussõnastik** (Diccionario de frecuencias léxicas de Kaalep & Muischnek).

---

## 1. Tabla Maestra de Unidades Curriculares (13 Módulos Reales)

Esta tabla mapea la progresión didáctica de los 13 módulos existentes en `src/data/modulesData.js`. Cada fila representa una unidad curricular con su propósito comunicativo, gramática nueva vs. reciclada y su evaluación por destrezas.

| Código | Nivel | Módulo ID | Título (ET / ES) | Can-Do (Descriptores Bilingües) | Gramática Nueva | Gramática Reciclada | Banda Vocabulario | Destreza Foco | Evaluación 4 Destrezas | Prerrequisitos | Duración Est. |
|---|---|---|---|---|---|---|---|---|---|---|---|
| **A1-U01** | A1 | `mod-01-a1-primeros-pasos` | *Tervitused ja tutvumine* / ¡Tere! Primeros Pasos | **ES:** Puedo saludar, presentarme, deletrear mi nombre y pronunciar la letra *õ* y sonidos bálticos.<br>**ET:** *Oskan tervitada, end tutvustada ja hääldada eesti keele häälikuid (sh õ).* | Fonética básica, longitud vocálica/consonántica, letra *õ*, entonación | — | Banda 1–100 (saludos, pronombres personales base, alfabeto) | *Rääkimine* (oral) + *Kuulamine* (audición) | 8 ítems lectura/fonética + grabación 30s presentación personal | — | 120 min |
| **A1-U02** | A1 | `mod-02-a1-oracion-basica` | *Lihtlause ja eitamine* / La Oración Básica | **ES:** Puedo construir oraciones afirmativas y negativas en presente y hacer preguntas con *Kas*.<br>**ET:** *Oskan moodustada lihtlauseid, eitust (ei) ja esitada kas-küsimusi.* | Orden canónico SVO, partícula interrogativa *Kas*, negación presente (*ei + tüvi*), ausencia de artículos | Pronombres personales (U01) | Banda 101–250 (verbos de alta frecuencia, números 1–10) | *Lugemine* (lectura) + *Kirjutamine* (escritura) | 10 ítems gramática SVO/Kas + redacción de 3 oraciones afirmativas/negativas | `mod-01` | 130 min |
| **A1-U03** | A1 | `mod-03-a1-trio-base` | *Kolm põhikäänet* / El Trío de Oro (Nom, Gen, Part) | **ES:** Puedo identificar el sujeto (Nom), expresar posesión (Gen) y usar el partitivo en frases cotidianas.<br>**ET:** *Oskan eristada kolme põhikäänet: Nimetav, Omastav ja Osastav (põhifraasides).* | *Nimetav* (Nom, sujeto), *Omastav* (Gen, posesión y base de flexión), *Osastav* (Part. Fases P1–P2: *keelt, kohvi*) | Estructura SVO (U02) | Banda 251–400 (sustantivos cotidianos, objetos de oficina, comida) | *Lugemine* + *Kirjutamine* | 12 ítems flexión tríada básica + ejercicio de declinación escrita de 5 sustantivos | `mod-02` | 150 min |
| **A1-U04** | A1 | `mod-04-a1-ubicacion-posesion` | *Kus ja kellel?* / Ubicación y Posesión | **ES:** Puedo decir dónde estoy, a dónde voy y expresar posesión con la estructura *Mul on*.<br>**ET:** *Oskan väljendada asukohta ja liikumist ning kasutada omamistarindit (Mul on / Mul ei ole).* | Casos interiores como fórmulas (*-s, -st, -sse/corta*), casos exteriores (*-l, -lt, -le*), posesión (*Mul on* + Nom / *Mul ei ole* + Part P3) | Trío de casos (U03), Negación (U02) | Banda 401–500 (ciudades estonias, lugares públicos, medios de transporte) | *Kuulamine* + *Rääkimine* | Comprensión auditiva 50s (indicaciones de lugar) + grabación oral (mi ciudad y posesiones) | `mod-03` | 140 min |
| **A1-U05** | A1 | `mod-05-a1-verbos-presente` | *Tegusõnad olevikus* / Verbos en Presente (-ma / -da) | **ES:** Puedo conjugar verbos regulares e irregulares en presente y distinguir el uso de infinitivos *-ma* y *-da*.<br>**ET:** *Oskan pöörata tegusõnu olevikus ja eristada ma- ja da-infinitiivi põhikasutust.* | Conjugación de presente (*-n, -d, -b, -me, -te, -vad*), distinción modal *-ma* (propósito/movimiento) vs *-da* (deseo/capacidad) | Casos locales (U04), SVO (U02) | Banda 501–650 (acciones cotidianas, aficiones, rutina diaria) | *Kirjutamine* + *Kuulamine* | Examen oficial A1: 15 preguntas MC + dictado auditivo + redacción breve (40 palabras) | `mod-04` | 160 min |
| **A2-U06** | A2 | `mod-06-a2-mundo-pasado` | *Minevikuvormid* / El Mundo del Pasado | **ES:** Puedo relatar eventos ocurridos en el pasado simple (*-sin*) y hablar de experiencias previas (*täisminevik*).<br>**ET:** *Oskan rääkida minevikusündmustest lihtminevikus (-sin) ja täisminevikus (olen teinud).* | Pretérito simple (*lihtminevik: -sin, -sid, -s*), pretérito perfecto con auxiliar (*täisminevik: olema + -nud*), pretérito pluscuamperfecto básico | Conjugación presente (U05), Omastav tüvi (U03) | Banda 651–800 (marcadores temporales pasados: *eile, eelmisel aastal*, viajes) | *Lugemine* + *Rääkimine* | Audio 1 min (anécdota de viaje) + narración oral de 45s de actividades de ayer | `mod-05` | 150 min |
| **A2-U07** | A2 | `mod-07-a2-describiendo-mundo` | *Astmevaheldus ja omadussõnad* / Describiendo el Mundo | **ES:** Puedo aplicar la alternancia consonántica (*k, p, t ↔ b, d, g*), comparar adjetivos y concordar con el nombre.<br>**ET:** *Mõistan astmevaheldust (tugev/nõrk) ja oskan võrrelda omadussõnu (-m, kõige -m).* | Gradación consonántica (*astmevaheldus* cualitativa/cuantitativa), comparativo (*-m* sobre raíz genitiva), regla V2 (*Täna lähen ma*) | Adjetivos base (U03), Locativos (U04) | Banda 801–1.000 (adjetivos de cualidad, clima, compras, ropa) | *Kirjutamine* + *Lugemine* | Test de flexión de raíces (débil/fuerte) + email informal describiendo una compra (60 palabras) | `mod-06` | 180 min |
| **A2-U08** | A2 | `mod-08-a2-casos-completos` | *Käändesüsteem ja partitiiv* / Los 14 Casos al Completo | **ES:** Puedo usar los casos semánticos (*-ks, -ni, -na, -ta, -ga*) y el partitivo plural con números y cantidades.<br>**ET:** *Oskan kasutada semantilisi käändeid (-ks, -ni, -na, -ta, -ga) ja mitmuse osastavat.* | Sistematización de casos semánticos, *mitmuse osastav* (Partitivo plural), Partitivo Fase P4 (numerales $\ge 2$) y P5 (verbos partitivos) | Los 6 casos locales (U04), Tríada de oro (U03) | Banda 1.001–1.200 (cantidades, profesiones, transporte, instrumentos) | *Lugemine* + *Kirjutamine* | Examen oficial A2: 20 ítems flexión + redacción formal básica (80 palabras) | `mod-07` | 190 min |
| **B1-U09** | B1 | `mod-09-b1-modos-verbales` | *Kõneviisid ja umbisikuline tegumood* / Modos Verbales y Pasiva | **ES:** Puedo dar instrucciones educadas (imperativo), expresar deseos hipotéticos (*-ks*) y usar la voz impersonal.<br>**ET:** *Oskan anda juhiseid (käskiv), väljendada tingimust (-ks) ja kasutada umbisikulist tegumoodi (-takse, -ti).* | Modo condicional (*tingiv: -ks*), modo imperativo (*käskiv: -ge/-ke*), voz impersonal presente y pasada (*umbisikuline: -takse, -tud, -ti*) | Tiempos del pasado (U06), Infinitivos (U05) | Banda 1.201–1.500 (reglamentos de trabajo, cortesía, recetas, noticias) | *Kuulamine* + *Kirjutamine* | Audio de instrucciones de oficina (2 min) + redacción de guía paso a paso | `mod-08` | 170 min |
| **B1-U10** | B1 | `mod-10-b1-estructuras-complejas` | *Laused ja verbiraam* / Estructuras Complejas y Posposiciones | **ES:** Puedo unir oraciones subordinadas con conectores y coma obligatoria, y aplicar el marco verbal y tríadas espaciales.<br>**ET:** *Oskan siduda lauseid (sest, et, kui, aga/vaid), kasutada verbiraami ja ruumilisi tagasõnu.* | Marco verbal (*Verbiraam*), conectores subordinados con coma obligatoria, contraste *aga* vs *vaid*, tríadas posposicionales (*alla/all/alt*) | Regla V2 (U07), Casos locales (U04) | Banda 1.501–1.800 (argumentación inicial, debate, relaciones espaciales complejas) | *Lugemine* + *Rääkimine* | Lectura de artículo de opinión (250 palabras) + grabación 60s argumentando una postura | `mod-09` | 160 min |
| **B1-U11** | B1 | `mod-11-b1-lexico-avanzado` | *Sõnamoodustus ja sihitise aspekt* / Fábrica de Palabras y Números | **ES:** Puedo derivar palabras compuestas (*liitsõnad*), usar sufijos (-ja, -us, -lik) y dominar el objeto total vs parcial.<br>**ET:** *Oskan tuletada sõnu, moodustada liitsõnu ja hallata täis- ja osasihitise reeglit.* | Formación de palabras (sufijos productivos), Objeto total vs parcial (Fase P7: aspecto télico/completivo con *ära/läbi*), regla ROIK | Objeto parcial (U03), Casos semánticos (U08) | Banda 1.801–2.100 (vocabulario abstracto, sociedad, e-Estonia) | *Kirjutamine* + *Lugemine* | Prueba de decisión del objeto (árbol de 4 pasos) + redacción de carta de motivación (100 palabras) | `mod-10` | 175 min |
| **B1-U12** | B1 | `mod-12-b1-preparacion-harno` | *Eksami ettevalmistus B1* / Rumbo a la Certificación Oficial HARNO | **ES:** Puedo afrontar el examen estatal oficial B1 resolviendo las 4 pruebas de comprensión y expresión con soltura.<br>**ET:** *Valmistun riiklikuks B1-tasemeeksamiks kõigis neljas osaoskuses (kuulamine, lugemine, kirjutamine, rääkimine).* | Consolidación global A1–B1, modo oblicuo (*kaudne kõneviis: -vat*), régimen verbal y preposicional estricto | Síntesis de todos los módulos anteriores | Banda 2.101–2.500 (administración pública, salud, cultura, vivienda) | *4 Destrezas Integradas* | Simulacro oficial completo HARNO B1: 4 pruebas cronometradas con baremo estatal | `mod-11` | 240 min |
| **PROG-U13**| PROG | `mod-13-prog-it-tech-startups` | *IT ja idufirmade eesti keel* / IT Tech: Estonio para Startups | **ES:** Puedo participar en daily stand-ups, code reviews, negociar salarios y describir arquitectura cloud en estonio.<br>**ET:** *Oskan suhelda IT- ja startup-keskkonnas (stand-up, code review, pilveteenused ja lepingud).* | Léxico técnico computacional, verbos frasales IT (*pushima, deployima, kokku jooksma*), condicional y pasiva en entorno corporativo | Modos verbales (U09), Sintaxis compleja (U10) | Banda Técnica Especializada (desarrollo de software, cloud, agile, legal tech) | *Rääkimine* + *Kirjutamine* | Pull Request review simulado en estonio + presentación oral de arquitectura técnica (90s) | `mod-12` | 200 min |

---

## 2. Descriptores de Competencia por Nivel (Can-Do Statements CEFR)

### Nivel A1 (Acceso / *Algaja keelekasutaja*)
- **ET:** *Ma oskan tervitada, end tutvustada ja teistelt lihtsaid küsimusi küsida (nimi, elukoht, keeled).*
- **ES:** Puedo saludar, presentarme y formular preguntas sencillas sobre datos personales (nombre, residencia, idiomas).
- **ET:** *Ma saan aru lühikestest igapäevastest siltidest, menüüdest ja selgest aeglasest kõnest.*
- **ES:** Comprendo carteles breves, menús y expresiones cotidianas enunciadas con lentitud y claridad.
- **ET:** *Ma suudan täita lihtsa registreerimisvormi oma isikuandmetega.*
- **ES:** Puedo rellenar un formulario básico de registro con mis datos personales.

### Nivel A2 (Plataforma / *Esmane keelekasutaja*)
- **ET:** *Ma saan hakkama igapäevastes suhtlusolukordades (poes, kohvikus, ühistranspordis, arsti juures).*
- **ES:** Me desenvuelvo en situaciones cotidianas habituales (tiendas, cafeterías, transporte público, médico).
- **ET:** *Ma oskan lühidalt kirjeldada oma perekonda, haridust, tööd ja minevikusündmusi.*
- **ES:** Sé describir de forma breve mi familia, mi trayectoria laboral y acontecimientos de mi pasado reciente.
- **ET:** *Ma mõistan lihtsate isiklike kirjade ja argiteadete põhisisu.*
- **ES:** Entiendo la idea principal de mensajes personales breves y avisos cotidianos.

### Nivel B1 (Umbral / *Iseseisev keelekasutaja — Kodakondsus ja Tööturg*)
- **ET:** *Ma suudan mõista selge standardkõne tuuma tuttavatel töö-, kooli- ja vabaajateemadel.*
- **ES:** Comprendo los puntos principales de un discurso claro en lengua estándar sobre temas conocidos (trabajo, estudio, ocio).
- **ET:** *Ma oskan koostada lihtsat seostatud teksti (ametlik e-kiri, avaldus, arvamuslugu).*
- **ES:** Puedo redactar textos sencillos y cohesionados (emails formales, solicitudes o artículos de opinión).
- **ET:** *Ma suudan põhjendada oma seisukohti ja kirjeldada oma eesmärke, unistusi ning kogemusi.*
- **ES:** Puedo justificar brevemente mis opiniones y explicar planes, ambiciones y experiencias.

### Nivel B2 (Avanzado / *Vilunud keelekasutaja*)
- **ET:** *Ma suudan mõista keerukate tekstide ja erialaste arutelude tuumikmõtteid.*
- **ES:** Comprendo las ideas complejas de textos extensos y debates profesionales de mi especialidad.
- **ET:** *Ma suhtlen piisavalt spontaanselt ja ladusalt emakeelse kõnelejaga ilma suurema pingutuseta.*
- **ES:** Me comunico con fluidez y espontaneidad con hablantes nativos sin esfuerzo notable.
- **ET:** *Ma oskan kirjutada selgeid ja üksikasjalikke tekste paljudel teemadel, kaaludes eri vaatenurkade poolt- ja vastuargumente.*
- **ES:** Puedo redactar textos claros y detallados defendiendo una postura mediante pros y contras.

### Nivel C1 (Dominio Operativo Eficaz / *Vaba keelekasutaja*)
- **ET:** *Ma mõistan pikki, nõudlikke tekste ning taban nendes varjatud tähendusvarjundeid ja stiililisi nüansse.*
- **ES:** Comprendo textos extensos y exigentes reconociendo sentidos implícitos y matices estilísticos.
- **ET:** *Ma kasutan keelt paindlikult ja tulemuslikult ühiskondlikel, akadeemilistel ja erialastel eesmärkidel.*
- **ES:** Utilizo la lengua de manera flexible y eficaz para fines sociales, académicos y profesionales de alto impacto.

---

## 3. Dosificación Rigurosa de los 14 Casos por Nivel CEFR

Esta matriz delimita cuándo un caso se introduce como fórmula fija memorizada (*chunk*) frente a cuándo se exige su dominio morfológico productivo y sistemático.

| # | Caso Estonio | Caso Español | Pregunta Rectora | Introducción Didáctica | Dominio Productivo | Notas Metodológicas Cruciales |
|---|---|---|---|---|---|---|
| **1** | **Nimetav** | Nominativo | *Kes? Mis?* | **A1** (U01) | **A1** | Forma base del diccionario. No equivale únicamente a "sujeto": también funciona como objeto total en imperativos (*Osta auto!*) e impersonales (*Auto ostetakse*). |
| **2** | **Omastav** | Genitivo | *Kelle? Mille?* | **A1** (U03) | **A1** | Expresa posesión (*Mari auto*) y objeto total de acción terminada (*Ma ostan auto*). Es la raíz obligatoria de flexión para los casos del 4 al 14. |
| **3** | **Osastav** | Partitivo | *Keda? Mida?* | **A1** (U03) | **A2** | **El caso nuclear para hispanohablantes.** Se introduce tempranamente en frases fijas y se domina productivamente en A2 a través de sus 7 fases. |
| **4** | **Sisseütlev** | Ilativo | *Kuhu? Millesse?* | **A1** *(chunk)* ➔ **A2** (U04/U08) | **A2** | Movimiento hacia el interior. En A1 se memorizan fórmulas fijas (*koju, kooli*); en A2 se sistematizan el sufijo *-sse* y las formas cortas irregulares en grado fuerte. |
| **5** | **Seesütlev** | Inesivo | *Kus? Milles?* | **A1** *(chunk)* ➔ **A2** (U04/U08) | **A2** | Permanencia en el interior (*-s*). En A1 se usa como fórmula (*Tallinnas, tööl*); en A2 se declina cualquier sustantivo sobre la raíz genitiva (*suures majas*). |
| **6** | **Seestütlev** | Elativo | *Kust? Millest?* | **A1** *(chunk)* ➔ **A2** (U04/U08) | **A2** | Origen desde el interior (*-st*). Rige origen (*koolist*) y régimen obligatorio del verbo *rääkima* (*räägime tööst* = hablamos del trabajo). |
| **7** | **Alaleütlev** | Alativo | *Kuhu? Kellele?* | **A2** (U04/U08) | **A2** | Movimiento hacia una superficie o destinatario personal (*-le*): *lauale, sõbrale* (a la mesa, al amigo). |
| **8** | **Alalütlev** | Adesivo | *Kus? Kellel?* | **A1** *(chunk)* ➔ **A2** (U04/U08) | **A2** | Ubicación sobre superficie o posesión (*-l*). En A1 se aprende como fórmula de posesión: *Mul on / Sul on*. En A2 se aplica morfológicamente a cualquier poseedor. |
| **9** | **Alaltütlev** | Ablativo | *Kust? Kellelt?* | **A2** (U04/U08) | **A2** | Origen desde una superficie o procedencia de una persona (*-lt*): *laualt, sõbralt* (de la mesa, del amigo). |
| **10** | **Saav** | Traslativo | *Kelleks? Milleks?* | **B1** (U08/U11) | **B1** | Transformación, cambio de estado, rol temporal o plazo (*-ks*): *hakkas õpetajaks, homseks* (se convirtió en profesor, para mañana). |
| **11** | **Rajav** | Terminativo | *Kelleni? Milleni?* | **B1** (U08/U11) | **B2** | Límite temporal o espacial (*-ni*): *kella viieni, majani* (hasta las cinco, hasta la casa). **Caso ROIK.** |
| **12** | **Olev** | Esivo | *Kellena? Millena?* | **B1** (U08/U11) | **B1** | Estado temporal o función desempeñada (*-na*): *töötan insenerina* (trabajo como ingeniero). **Caso ROIK.** |
| **13** | **Ilmaütlev** | Abesivo | *Kelleta? Milleta?* | **B1** (U08/U11) | **B1** | Ausencia o privación (*-ta*): *ilma rahata, kohvita* (sin dinero, sin café). **Caso ROIK.** |
| **14** | **Kaasaütlev** | Comitativo | *Kellega? Millega?* | **A2** *(básico)* ➔ **B1** (U08) | **B1** | Compañía o instrumento (*-ga*): *sõbraga, bussiga* (con el amigo, en autobús). **Caso ROIK.** |

### 📌 La Regla de Oro «ROIK»
En los casos 11 al 14 (**R**ajav, **O**lev, **I**lmaütlev, **K**aasaütlev), a diferencia de los primeros 10 casos donde el adjetivo concuerda obligatoriamente (*ilusas majas*), **el adjetivo calificador se congela en Genitivo Singular y NO toma la desinencia del caso**:
- *suure majani* (¡no: ~~suureni majani~~!)
- *hea õpetajana* (¡no: ~~heana õpetajana~~!)
- *külma veeta* (¡no: ~~külmata veeta~~!)
- *uue autoga* (¡no: ~~uuega autoga~~!)

Esta regla se enseña de manera explícita en **B1**, cuando se introducen estos 4 casos juntos, jamás en A1.

---

## 4. Bandas de Frecuencia Léxica (Alineación con el Sagedussõnastik)

El vocabulario activo de la plataforma se dosifica en 5 bandas de frecuencia acumulativa para garantizar que el estudiante memorice primero las palabras de máxima rentabilidad comunicativa:

| Nivel CEFR | Vocabulario Acumulado | Banda de Frecuencia | Criterio de Selección Curricular |
|---|:---:|:---:|---|
| **A1** | **~500 palabras** | **Banda 1 (Top 1–500)** | Vocabulario de supervivencia inmediata: saludos, familia nuclear, números 1–100, colores, alimentos básicos, días de la semana, lugares comunes de la ciudad, verbos cotidianos (*elama, olema, rääkima, sööma, jooma, minema*). |
| **A2** | **~1.200 palabras** | **Banda 2 (Top 501–1.200)** | Vida cotidiana en sociedad: compras, trámites sencillos, transportes, salud y cuerpo humano, profesiones, ropa, clima, tiempo pasado y marcadores cronológicos (*eile, homme, eelmisel nädalal*). |
| **B1** | **~2.500 palabras** | **Banda 3 (Top 1.201–2.500)** | Interacción ciudadana y laboral: trabajo en oficina, administración digital (*e-Estonia, ID-kaart*), expresión de opiniones, acuerdos, emociones, conectores argumentativos y descripción de sucesos. Requisito para el examen estatal de nacionalidad. |
| **B2** | **~4.000 palabras** | **Banda 4 (Top 2.501–4.000)** | Comunicación técnica y abstracta: prensa, noticias, debates sociopolíticos, formulación de hipótesis, vocabulario formal corporativo y registros estilísticos. |
| **C1 / IT** | **~6.000+ palabras** | **Banda 5 (Top 4.001–6.000+)** | Dominio profesional profundo y léxico tecnológico: ingeniería de software, arquitectura cloud, términos legales y contractuales, modismos avanzados y retórica académica. |

---

## 5. Estructura de Evaluación de las 4 Destrezas Oficiales (HARNO / EKK)

Para cumplir con los estándares del examen estatal de Estonia (*Riiklik Tasemeeksam*), el sistema de evaluación trasciende el quiz de opción múltiple y pondera las cuatro destrezas lingüísticas.

### Estructura por Nivel
- **A1:**
  - *Kuulamine* (Audición): 5 ítems de respuesta corta sobre audio auténtico de 30–45s (presentaciones, números, precios).
  - *Lugemine* (Lectura): 5 ítems sobre texto informativo breve (80–100 palabras: cartel, menú, horario).
  - *Kirjutamine* (Escritura): Rellenar un formulario de registro (5 campos) + 3 oraciones de presentación personal.
  - *Rääkimine* (Expresión Oral): Grabación de audio de 30s respondiendo a 3 preguntas de presentación personal + autoevaluación contra audio modelo.
- **A2:**
  - *Kuulamine*: 8 ítems sobre diálogos cotidianos de 1–1.5 min (tienda, cafetería, direcciones).
  - *Lugemine*: 8 ítems sobre mensaje personal, aviso o nota de trabajo (150 palabras).
  - *Kirjutamine*: Redacción de un email informal de 50–80 palabras disculpándose o haciendo una invitación.
  - *Rääkimine*: Grabación de 60s describiendo la rutina diaria o las vacaciones pasadas.
- **B1 (Examen Estatal de Ciudadanía):**
  - *Kuulamine*: 10 ítems sobre entrevistas o noticias de radio de 2 min.
  - *Lugemine*: 10 ítems sobre artículos de prensa o reglamentos (250 palabras).
  - *Kirjutamine*: Redacción formal de 100–120 palabras (carta de reclamación, petición a la comunidad de vecinos o solicitud laboral). Rúbrica oficial de 4 criterios: adecuación, corrección gramatical, léxico y cohesión.
  - *Rääkimine*: Grabación de 90s expresando acuerdo o desacuerdo sobre un tema social.
- **B2 / C1:**
  - Evaluación avanzada de comprensión de conferencias (3–4 min), ensayos argumentativos estructurados (180–250 palabras) y exposiciones orales fluidas.

**Criterio de Aprobación Global:** Calificación $\ge 75\%$ en el cómputo total, con un mínimo obligatorio del $60\%$ en cada una de las 4 destrezas independientes.

---

## 6. Progresión Didáctica del Caso Partitivo (*Osastav*: 7 Sub-fases)

El partitivo es el principal reto de interferencia lingüística para los hispanohablantes. En lugar de enseñarlo de forma abstracta en una sola lección, Keeleleek lo introduce gradualmente en 7 fases:

```
[A1] P1: Frase fija ➔ P2: Alimento en curso ➔ P3: Negación objeto ➔ P4: Números ≥ 2
                                                                       │
[A2] P5: Verbos partitivos ◄──────── P6: Sujeto partitivo plural ──────┘
  │
[B1] P7: Oposición de Aspecto (Total vs Parcial / Lõpetatud vs Kestev)
```

| Sub-Fase | Nivel | Función Gramatical | Ejemplo en Estonio | Estrategia Pedagógica para Hispanohablantes |
|---|:---:|---|---|---|
| **P1** | **A1** (U01) | Frase fija con verbos de lengua y estudio | *Ma räägin eesti keelt.*<br>*Ma õpin hispaania keelt.* | Se enseña como fórmula memorizada: "idioma + *keelt*". No se analiza la desinencia morfológica todavía. |
| **P2** | **A1** (U03) | Sustantivos de materia/masa no delimitados | *Ma joon kohvi.*<br>*Palun mulle leiba ja vett.* | Se explica que no se bebe "todo el café del mundo", sino una cantidad indeterminada (función cuantitativa). |
| **P3** | **A1** (U04) | Objeto directo bajo negación obligatoria | *Ma ei osta autot.*<br>*Meil ei ole aega.* | **Regla de oro mnemotécnica:** "Oración negativa con verbo transitivo = objeto SIEMPRE en partitivo". |
| **P4** | **A1** (U08) | Cuantificación tras numerales cardinales $\ge 2$ | *kaks autot, viis eurot*<br>*(pero: üks auto [Nom])* | **Regla matemática:** Todo número a partir del 2 exige sustantivo en Partitivo Singular y verbo en 3ª persona singular (*Laual on viis raamatut*). |
| **P5** | **A2** (U08) | Verbos de régimen partitivo obligatorio | *Ma armastan sind.*<br>*Me ootame bussi.* | Lista cerrada de ~20 verbos afectivos y de proceso continuado (*armastama, ootama, aitama, vaatama, kuulama, segama*) que exigen partitivo por naturaleza léxica. |
| **P6** | **A2** (U08) | Sujeto de existencia con cantidad indefinida | *Toas on lapsi.*<br>*Laual on huvitavaid raamatuid.* | Expresar "hay personas / hay libros" en plural existencial requiere sujeto en Partitivo Plural (*-id / -eid*). |
| **P7** | **B1** (U11) | Oposición de aspecto: Objeto Total vs. Parcial | *Ma lugesin raamatut* (en proceso)<br>vs. *Ma lugesin raamatu läbi* (terminado) | Contraste entre acción inacabada/durativa (Partitivo) y acción finalizada con resultado alcanzado (Genitivo/Nominativo total con partículas como *ära, läbi*). |

---

## 7. Grafo de Prerrequisitos Gramaticales (Arquitectura Relacional)

La adquisición de la morfología estonia responde a un grafo de dependencias estricto. La plataforma estructura los 67 temas bajo esta jerarquía:

```
[Nimetav (Nom - A1)]
    │
    ▼
[Omastav (Gen - A1)] ────────┬───────────────────────────┐
    │                        │                           │
    ▼                        ▼                           ▼
[Osastav (Part - A1)]   [Locativos A2]           [Objeto Total A2/B1]
  ├─ P1 Chunks (A1)       ├─ Interiores (-s/-st/-sse)    ├─ Genitivo singular (A2)
  ├─ P2 Masa (A1)         └─ Exteriores (-l/-lt/-le)     └─ Nominativo total (B1)
  ├─ P3 Negación (A1)        │                           │
  ├─ P4 Números ≥2 (A1)      ▼                           ▼
  ├─ P5 Verbos part (A2)  [Casos Semánticos B1]      [Aspecto Télico B1]
  ├─ P6 Sujetos pl (A2)   (-ks, -ni, -na, -ta, -ga)  (partículas ära, läbi)
  └─ P7 Aspecto (B1)         │
                             ▼
                     [Regla ROIK (B1)]
                     (Adjetivo congelado en Genitivo)
```

---

## 8. Brechas Conocidas y Decisiones Pendientes (`[REVISAR]`)

Para transparencia técnica y control de deuda curricular, los siguientes puntos quedan registrados para refinamiento progresivo:
1. `[REVISAR]` **Nivel C1 en `modulesData.js`**: Los módulos actuales llegan formalmente hasta B1 avanzado (`mod-12`) y especialidad tecnológica (`mod-13`). El temario específico de debate C1 (filosofía, ensayo sociológico profundo) se expandirá en una fase posterior.
2. `[REVISAR]` **Grabación Oral Nativa**: Actualmente la autoevaluación oral de *Rääkimine* depende del modelo auditivo Web Speech API y la rúbrica guiada. La integración con STT (*Speech-to-Text*) de precisión fonética se abordará en el hito P3.
3. `[REVISAR]` **Rol `teacher` en Base de Datos**: Declarado como valor válido en la restricción CHECK de PostgreSQL (`supabase.sql`), pero sin interfaz de usuario asignada en el MVP (reserva para tutores en fases multi-usuario).
