import fs from 'fs';
import path from 'path';

const targetFile = path.resolve('src/data/workbookData.js');
let code = fs.readFileSync(targetFile, 'utf8');

const regexEstonian = /texto_estonio:\s*`Tere! Minu nimi on Kaspar[\s\S]*?Elu Tallinnas on mugav ja rahulik\.`/;
const regexSpanish = /traduccion_espanol:\s*`¡Hola! Mi nombre es Kaspar[\s\S]*?La vida en Tallin es cómoda y tranquila\.`/;

const newEstonian = `texto_estonio: \`Sisekohakäänded väljendavad ruumisuhteid suletud ruumis, hoones, asulas või riigis. Eesti keeles on kolm peamist sisekohakäänet: seesütlev (kus?), seestütlev (kust?) ja sisseütlev (kuhu?). Kõik need käänded moodustatakse ainsuse omastava käände tüvest. Kui nimisõna ees on omadussõna, siis peab ka omadussõna samas käändes ühilduma.

1. Seesütlev kääne (Inesiiv, lõpp -s). Küsimused on: Kus? Milles? Kelles? Reegel: omastav tüvi pluss "-s". Näited: Tallinn -> Tallinna -> Tallinnas; ilus maja -> ilusas majas; kaasaegne kontor -> kaasaegses kontoris. See kääne väljendab staatilist olekut või tegevust millegi sees.

2. Seestütlev kääne (Elatiiv, lõpp -st). Küsimused on: Kust? Millest? Kellest? Reegel: omastav tüvi pluss "-st". Näited: kool -> kooli -> koolist; vana maja -> vanast majast; uus projekt -> uuest projektist. Elatiiv väljendab liikumist seest välja või alguspunkti. Tähtis reegel: tegusõna "rääkima" nõuab alati seestütlevat käänet (räägime elust, räägime tööst).

3. Sisseütlev kääne (Illatiiv, lõpp -sse või lühike vorm). Küsimused on: Kuhu? Millesse? Kellesse? Reegel: omastav tüvi pluss "-sse" või spetsiaalne lühike vorm tugevas astmes. Näited: maja -> majasse või majja; kool -> kooli; pood -> poodi; kabinet -> kabinetti. See kääne väljendab suunatud liikumist ruumi või objekti sisse.\``;

const newSpanish = `traduccion_espanol: \`Los casos locales interiores expresan relaciones espaciales dentro de un espacio cerrado, edificio, localidad o país. En la lengua estonia existen tres casos interiores principales: el inesivo (¿dónde?), el elativo (¿de dónde?) y el ilativo (¿adónde?). Todos estos casos se construyen sobre la raíz del genitivo singular. Si el sustantivo va precedido de un adjetivo, el adjetivo debe concordar obligatoriamente en el mismo caso.

1. Caso Inesivo (Inesiiv, sufijo -s). Preguntas clave: ¿Dónde? ¿En qué? ¿En quién? (Kus? Milles? Kelles?). Regla morfológica: Raíz del genitivo singular + sufijo "-s". Ejemplos: Tallinn -> genitivo Tallinna -> Tallinnas (en Tallin); ilus maja -> ilusas majas (en la casa bonita); kaasaegne kontor -> kaasaegses kontoris (en la oficina moderna). Expresa estado estático o actividad en el interior.

2. Caso Elativo (Elatiiv, sufijo -st). Preguntas clave: ¿De dónde? ¿De qué tema? ¿De parte de quién? (Kust? Millest? Kellest?). Regla morfológica: Raíz del genitivo singular + sufijo "-st". Ejemplos: kool -> genitivo kooli -> koolist (de la escuela); vana maja -> vanast majast (de la casa vieja); uus projekt -> uuest projektist (del nuevo proyecto). Expresa salida o punto de origen interior. Regla fundamental de régimen: el verbo "rääkima" (hablar de) exige obligatoriamente caso elativo (räägime tööst = hablamos del trabajo).

3. Caso Ilativo (Illatiiv, sufijo -sse o forma corta). Preguntas clave: ¿Adónde? ¿Hacia qué interior? (Kuhu? Millesse? Kellesse?). Regla morfológica: Raíz del genitivo + "-sse" o la forma corta especial en grado fuerte. Ejemplos: maja -> majasse o majja (a la casa); kool -> kooli (a la escuela); pood -> poodi (a la tienda); kabinet -> kabinetti (al despacho). Expresa movimiento direccional de ingreso hacia el interior.\``;

code = code.replace(regexEstonian, newEstonian);
code = code.replace(regexSpanish, newSpanish);

fs.writeFileSync(targetFile, code, 'utf8');
console.log('Successfully updated workbookData.js with pure grammar!');
