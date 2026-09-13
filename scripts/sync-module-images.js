import fs from 'fs';

let code = fs.readFileSync('./src/data/modulesData.js', 'utf8');

const map = {
  'mod-a1-fundamentos-esenciales': '/src/assets/images/fundamentos-esenciales.jpg',
  'mod-a1-introducci-n-y-fundamentos': '/src/assets/images/saludos-y-presentaciones.jpg',
  'mod-a1-la-estructura-de-la-oraci-n': '/src/assets/images/la-estructura-de-la-oracion.jpg',
  'mod-a1-la-vida-cotidiana': '/src/assets/images/la-vida-cotidiana.jpg',
  'mod-a1-mi-mundo': '/src/assets/images/familia-y-personas.jpg',
  'mod-a1-presente-y-pasado': '/src/assets/images/presente-y-pasado.jpg',
  'mod-a2-comunicaci-n-y-cultura': '/src/assets/images/comunicacion-y-cultura.jpg',
  'mod-a2-descripciones-y-comparaciones': '/src/assets/images/descripciones-y-comparaciones.jpg',
  'mod-a2-gustos-y-preferencias': '/src/assets/images/gustos-y-preferencias.jpg',
  'mod-a2-pasado-y-futuro': '/src/assets/images/pasado-y-futuro.jpg',
  'mod-b1-gram-tica-y-estructura': '/src/assets/images/gramatica-y-estructura.jpg',
  'mod-b1-m-dulo-4-adjetivos-adverbios-y-pronombres': '/src/assets/images/modulo-4-adjetivos-adverbios-pronombres.jpg',
  'mod-b1-opini-n-y-debate': '/src/assets/images/opinion-y-debate.jpg',
  'mod-b1-oraciones-y-conexiones': '/src/assets/images/oraciones-y-conexiones.jpg',
  'mod-b1-temas-actuales': '/src/assets/images/temas-actuales.jpg',
  'mod-b2-estilo-y-registro': '/src/assets/images/estilo-y-registro.jpg',
  'mod-b2-gram-tica-avanzada': '/src/assets/images/gramatica-avanzada.jpg',
  'mod-b2-m-dulo-5-modos-voz-pasiva-y-otros-temas': '/src/assets/images/modulo-5-modos-voz-pasiva.jpg',
  'mod-b2-sociedad-y-pol-tica': '/src/assets/images/sociedad-y-politica.jpg',
  'mod-b2-temas-especializados': '/src/assets/images/temas-especializados.jpg',
  'mod-c1-consolidaci-n-y-fluidez': '/src/assets/images/consolidacion-y-fluidez.jpg',
  'mod-c1-maestr-a-gramatical': '/src/assets/images/maestria-gramatical.jpg',
  'mod-c1-matices-y-estilo': '/src/assets/images/matices-y-estilo.jpg',
  'mod-c1-m-dulo-10-cultura-modismos-y-expresi-n-avanzada': '/src/assets/images/modulo-10-cultura-modismos.jpg',
  'mod-c1-m-dulo-11-consolidaci-n-y-certificaci-n-final-c1': '/src/assets/images/modulo-11-certificacion-final-c1.jpg',
  'mod-c1-m-dulo-6-palabras-avanzadas-y-cultura': '/src/assets/images/modulo-6-palabras-avanzadas-cultura.jpg',
  'mod-c1-m-dulo-9-pr-ctica-de-conversaci-n-y-negocios-en-tecnolog-a': '/src/assets/images/modulo-9-conversacion-negocios-tech.jpg',
  'mod-c1-temas-avanzados': '/src/assets/images/temas-avanzados.jpg',
  'mod-prog-especialidad-it-software-i-': '/src/assets/images/especialidad-it-software-1.jpg',
  'mod-prog-especialidad-it-software-ii-': '/src/assets/images/especialidad-it-software-2.jpg',
  'mod-prog-especialidad-it-software-iii-': '/src/assets/images/especialidad-it-software-3.jpg'
};

for (const [id, bg] of Object.entries(map)) {
  const regex = new RegExp(`("id":\\s*"${id}"[\\s\\S]*?"bgImage":\\s*")[^"]+(")`, 'g');
  code = code.replace(regex, `$1${bg}$2`);
}

fs.writeFileSync('./src/data/modulesData.js', code);
console.log('Successfully updated all 31 module bgImages in modulesData.js');
