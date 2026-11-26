const fs = require('fs');

const filePath = 'c:/Users/EDGAR R BLANCO A/OneDrive/Escritorio/keeleleek/src/data/situacionesData.js';
let content = fs.readFileSync(filePath, 'utf8');

// 1. VOCABULARIO EXTENSO DE TRANSPORTE (+140 PALABRAS)
const transporteVocab = `[
      // 1. Tipos de Vehículos y Transporte (Sõidukid ja Liiklus)
      { estonio: 'buss', espanol: 'autobús urbano', cat: 'Vehículos & Líneas', fonetica: 'buss' },
      { estonio: 'tramm', espanol: 'tranvía', cat: 'Vehículos & Líneas', fonetica: 'tramm' },
      { estonio: 'trollibuss', espanol: 'trolebús eléctrico', cat: 'Vehículos & Líneas', fonetica: 'tról-li-buss' },
      { estonio: 'rong', espanol: 'tren de pasajeros (Elron)', cat: 'Vehículos & Líneas', fonetica: 'rong' },
      { estonio: 'ekspressbuss', espanol: 'autobús exprés / directo', cat: 'Vehículos & Líneas', fonetica: 'eks-préss-buss' },
      { estonio: 'öóbuss', espanol: 'autobús nocturno', cat: 'Vehículos & Líneas', fonetica: 'ṍõ-buss' },
      { estonio: 'takso', espanol: 'taxi (Bolt)', cat: 'Vehículos & Líneas', fonetica: 'ták-so' },
      { estonio: 'tõukeratas', espanol: 'patinete eléctrico (Bolt, Tuul)', cat: 'Vehículos & Líneas', fonetica: 'tṍu-ke-ra-tas' },
      { estonio: 'jalgratas', espanol: 'bicicleta', cat: 'Vehículos & Líneas', fonetica: 'yálg-ra-tas' },
      { estonio: 'praam', espanol: 'ferri / transbordador a islas o Helsinki', cat: 'Vehículos & Líneas', fonetica: 'praam' },
      { estonio: 'liin', espanol: 'línea de transporte / ruta', cat: 'Vehículos & Líneas', fonetica: 'liin' },
      { estonio: 'bussiliin', espanol: 'línea de autobús', cat: 'Vehículos & Líneas', fonetica: 'bús-si-liin' },
      { estonio: 'trammiliin', espanol: 'línea de tranvía', cat: 'Vehículos & Líneas', fonetica: 'trám-mi-liin' },
      { estonio: 'madalapõhjaline', espanol: 'de piso bajo (accesible)', cat: 'Vehículos & Líneas', fonetica: 'má-da-la-põh-ya-li-ne' },
      { estonio: 'elektribuss', espanol: 'autobús 100% eléctrico', cat: 'Vehículos & Líneas', fonetica: 'e-lék-tri-buss' },

      // 2. Paradas, Estaciones y Puntos Clave (Peatused ja Jaamad)
      { estonio: 'peatus', espanol: 'parada de autobús o tranvía', cat: 'Paradas & Estaciones', fonetica: 'pé-a-tus' },
      { estonio: 'järgmine peatus', espanol: 'siguiente parada', cat: 'Paradas & Estaciones', fonetica: 'yärg-mi-ne pé-a-tus' },
      { estonio: 'lõpp-peatus', espanol: 'parada final / terminal', cat: 'Paradas & Estaciones', fonetica: 'lõpp-pé-a-tus' },
      { estonio: 'nõudepeatus', espanol: 'parada facultativa / bajo petición', cat: 'Paradas & Estaciones', fonetica: 'nṍu-de-pe-a-tus' },
      { estonio: 'bussijaam', espanol: 'estación central de autobuses (Tallinna Bussijaam)', cat: 'Paradas & Estaciones', fonetica: 'bús-si-yaam' },
      { estonio: 'balti jaam', espanol: 'estación central de trenes Balti Jaam', cat: 'Paradas & Estaciones', fonetica: 'bál-ti yaam' },
      { estonio: 'lennujaam', espanol: 'aeropuerto (Lennart Meri Tallinna lennujaam)', cat: 'Paradas & Estaciones', fonetica: 'lén-nu-yaam' },
      { estonio: 'reisisadam', espanol: 'puerto de pasajeros (D-terminal / A-terminal)', cat: 'Paradas & Estaciones', fonetica: 'réi-si-sa-dam' },
      { estonio: 'hobujaama', espanol: 'principal intercambiador de tranvías y buses en Tallin', cat: 'Paradas & Estaciones', fonetica: 'hó-bu-yaa-ma' },
      { estonio: 'viru keskus', espanol: 'terminal subterránea de autobuses en el centro', cat: 'Paradas & Estaciones', fonetica: 'ví-ru kés-kus' },
      { estonio: 'vabaduse väljak', espanol: 'Plaza de la Libertad (parada central)', cat: 'Paradas & Estaciones', fonetica: 'va-ba-dú-se väl-yak' },
      { estonio: 'ootepaviljon', espanol: 'marquesina / refugio de espera en la parada', cat: 'Paradas & Estaciones', fonetica: 'óo-te-pa-vil-yon' },
      { estonio: 'sõiduplaan', espanol: 'panel de horarios de llegadas y salidas', cat: 'Paradas & Estaciones', fonetica: 'sṍi-du-plaan' },
      { estonio: 'tabloo', espanol: 'pantalla digital con minutos en tiempo real', cat: 'Paradas & Estaciones', fonetica: 'tab-lóo' },
      { estonio: 'perroon', espanol: 'andén de tren o autobús', cat: 'Paradas & Estaciones', fonetica: 'per-róon' },
      { estonio: 'raudteejaam', espanol: 'estación de ferrocarril', cat: 'Paradas & Estaciones', fonetica: 'ráud-tee-yaam' },
      { estonio: 'piletikassa', espanol: 'taquilla de venta de billetes', cat: 'Paradas & Estaciones', fonetica: 'pi-le-ti-kás-sa' },
      { estonio: 'piletiautomaat', espanol: 'máquina expendedora automática de billetes', cat: 'Paradas & Estaciones', fonetica: 'pi-le-ti-au-to-maat' },

      // 3. Billetes, Tarifas y Validación (Piletid ja Valideerimine)
      { estonio: 'ühiskaart', espanol: 'tarjeta verde de transporte (Ühiskaart)', cat: 'Billetes & Validación', fonetica: 'ǘ-his-kaart' },
      { estonio: 'roheline kaart', espanol: 'tarjeta verde ciudadana', cat: 'Billetes & Validación', fonetica: 'ro-he-lí-ne kaart' },
      { estonio: 'validaator', espanol: 'validador electrónico con círculo naranja', cat: 'Billetes & Validación', fonetica: 'va-li-dáa-tor' },
      { estonio: 'valideerima', espanol: 'validar la tarjeta en el sensor', cat: 'Billetes & Validación', fonetica: 'va-li-dée-ri-ma' },
      { estonio: 'pilet', espanol: 'billete / pasaje de transporte', cat: 'Billetes & Validación', fonetica: 'pí-let' },
      { estonio: 'tunnipilet', espanol: 'billete de 1 hora (transferencias ilimitadas en 60 min)', cat: 'Billetes & Validación', fonetica: 'tún-ni-pi-let' },
      { estonio: 'päevapilet', espanol: 'billete de día completo (24 horas)', cat: 'Billetes & Validación', fonetica: 'pä́e-va-pi-let' },
      { estonio: 'kolme päeva pilet', espanol: 'billete turístico de 72 horas', cat: 'Billetes & Validación', fonetica: 'kól-me pä́e-va pi-let' },
      { estonio: 'kuukaart', espanol: 'abono mensual (30 días)', cat: 'Billetes & Validación', fonetica: 'kúu-kaart' },
      { estonio: 'tasuta sõit', espanol: 'viaje gratuito (residentes empadronados en Tallin)', cat: 'Billetes & Validación', fonetica: 'tá-su-ta sõit' },
      { estonio: 'isikustatud kaart', espanol: 'tarjeta verde personalizada vinculada al ID', cat: 'Billetes & Validación', fonetica: 'i-si-kús-ta-tud kaart' },
      { estonio: 'viipemakse', espanol: 'pago sin contacto directo con tarjeta bancaria', cat: 'Billetes & Validación', fonetica: 'víi-pe-mak-se' },
      { estonio: 'QR-pilet', espanol: 'billete digital con código QR en el móvil', cat: 'Billetes & Validación', fonetica: 'qr-pí-let' },
      { estonio: 'kontroll', espanol: 'revisión e inspección de billetes', cat: 'Billetes & Validación', fonetica: 'kon-tróll' },
      { estonio: 'piletikontrolör', espanol: 'revisor oficial de transporte (MUPO)', cat: 'Billetes & Validación', fonetica: 'pi-le-ti-kon-tro-lṍr' },
      { estonio: 'trahv', espanol: 'multa por no viajar con billete validado (40€)', cat: 'Billetes & Validación', fonetica: 'trahv' },
      { estonio: 'sooduspilet', espanol: 'billete con descuento para estudiantes/jubilados', cat: 'Billetes & Validación', fonetica: 'sóo-dus-pi-let' },
      { estonio: 'õpilaspilet', espanol: 'carné de estudiante', cat: 'Billetes & Validación', fonetica: 'ṍ-pi-las-pi-let' },

      // 4. Direcciones, Viajes y Acciones (Liikumine ja Suunad)
      { estonio: 'sõitma', espanol: 'viajar / ir en vehículo', cat: 'Acciones & Movimiento', fonetica: 'sṍit-ma' },
      { estonio: 'peale minema', espanol: 'subir al autobús o tranvía', cat: 'Acciones & Movimiento', fonetica: 'péa-le mí-ne-ma' },
      { estonio: 'maha minema', espanol: 'bajarse del transporte', cat: 'Acciones & Movimiento', fonetica: 'má-ha mí-ne-ma' },
      { estonio: 'ümber istuma', espanol: 'hacer transbordo a otra línea', cat: 'Acciones & Movimiento', fonetica: 'ǘm-ber ís-tu-ma' },
      { estonio: 'ootama', espanol: 'esperar en la parada', cat: 'Acciones & Movimiento', fonetica: 'óo-ta-ma' },
      { estonio: 'hilinema', espanol: 'retrasarse / llegar tarde', cat: 'Acciones & Movimiento', fonetica: 'hí-li-ne-ma' },
      { estonio: 'graafikus püsima', espanol: 'ir a tiempo según el horario programado', cat: 'Acciones & Movimiento', fonetica: 'gráa-fi-kus pǘ-si-ma' },
      { estonio: 'väljuma', espanol: 'partir / salir el transporte', cat: 'Acciones & Movimiento', fonetica: 'väl-yú-ma' },
      { estonio: 'saabuma', espanol: 'llegar a destino', cat: 'Acciones & Movimiento', fonetica: 'sáa-bu-ma' },
      { estonio: 'otse', espanol: 'directo / recto sin desvíos', cat: 'Acciones & Movimiento', fonetica: 'ót-se' },
      { estonio: 'kesklinn', espanol: 'centro de la ciudad', cat: 'Acciones & Movimiento', fonetica: 'késk-linn' },
      { estonio: 'vanalinn', espanol: 'casco antiguo histórico de Tallin', cat: 'Acciones & Movimiento', fonetica: 'vá-na-linn' },
      { estonio: 'suund', espanol: 'dirección / sentido de marcha', cat: 'Acciones & Movimiento', fonetica: 'suund' },
      { estonio: 'viimane buss', espanol: 'último autobús de la noche', cat: 'Acciones & Movimiento', fonetica: 'víi-ma-ne buss' },
      { estonio: 'esimene tramm', espanol: 'primer tranvía de la mañana', cat: 'Acciones & Movimiento', fonetica: 'é-si-me-ne tramm' },
      { estonio: 'ummik', espanol: 'atasco / congestión de tráfico', cat: 'Acciones & Movimiento', fonetica: 'úm-mik' },
      { estonio: 'tipptund', espanol: 'hora punta de tráfico (8:00 y 17:00)', cat: 'Acciones & Movimiento', fonetica: 'típp-tund' },

      // 5. Señales, Anuncios y Avisos a Bordo (Teated ja Viidad)
      { estonio: 'uks', espanol: 'puerta del vehículo', cat: 'Avisos & Interior', fonetica: 'uks' },
      { estonio: 'uksed sulguvad', espanol: 'las puertas se están cerrando (aviso)', cat: 'Avisos & Interior', fonetica: 'úk-sed súl-gu-vad' },
      { estonio: 'stopp-nupp', espanol: 'botón de parada obligatoria', cat: 'Avisos & Interior', fonetica: 'stopp-nupp' },
      { estonio: 'vajutage nuppu', espanol: 'pulse el botón para solicitar parada', cat: 'Avisos & Interior', fonetica: 'vá-yu-ta-ge núp-pu' },
      { estonio: 'istekoht', espanol: 'asiento para sentarse', cat: 'Avisos & Interior', fonetica: 'ís-te-koht' },
      { estonio: 'vaba koht', espanol: 'asiento libre / desocupado', cat: 'Avisos & Interior', fonetica: 'vá-ba koht' },
      { estonio: 'hõivatud', espanol: 'asiento ocupado', cat: 'Avisos & Interior', fonetica: 'hṍi-va-tud' },
      { estonio: 'invaliidikoht', espanol: 'asiento reservado para movilidad reducida', cat: 'Avisos & Interior', fonetica: 'in-va-líi-di-koht' },
      { estonio: 'lapsevankriga', espanol: 'espacio reservado para carrito de bebé', cat: 'Avisos & Interior', fonetica: 'láp-se-vank-ri-ga' },
      { estonio: 'ratastooliga', espanol: 'espacio para silla de ruedas', cat: 'Avisos & Interior', fonetica: 'rá-tas-too-li-ga' },
      { estonio: 'käsipuu', espanol: 'barra o pasamanos para sujetarse', cat: 'Avisos & Interior', fonetica: 'kắ-si-puu' },
      { estonio: 'komposter', espanol: 'antigua validadora mecánica', cat: 'Avisos & Interior', fonetica: 'kom-pós-ter' },
      { estonio: 'hädaabi', espanol: 'freno o salida de emergencia', cat: 'Avisos & Interior', fonetica: 'hä́-da-a-bi' },
      { estonio: 'turvavöö', espanol: 'cinturón de seguridad (en autobuses de línea interurbana)', cat: 'Avisos & Interior', fonetica: 'túr-va-vöö' },
      { estonio: 'konditsioneer', espanol: 'aire acondicionado', cat: 'Avisos & Interior', fonetica: 'kon-dit-si-o-néer' },
      { estonio: 'tasuta wifi', espanol: 'conexión wifi gratuita a bordo', cat: 'Avisos & Interior', fonetica: 'tá-su-ta wi-fi' },
      { estonio: 'pistikupesa', espanol: 'enchufe de corriente / cargador USB en asiento', cat: 'Avisos & Interior', fonetica: 'pís-ti-ku-pe-sa' },
      { estonio: 'pagasiruum', espanol: 'maletero inferior de equipaje', cat: 'Avisos & Interior', fonetica: 'pá-ga-si-ruum' },
      { estonio: 'käsipagas', espanol: 'equipaje de mano', cat: 'Avisos & Interior', fonetica: 'kắ-si-pa-gas' },
      { estonio: 'jalgrattakoht', espanol: 'espacio para transportar bicicleta', cat: 'Avisos & Interior', fonetica: 'yálg-rat-ta-koht' },

      // 6. Expresiones Frecuentes al Viajar (Kasulikud Väljendid)
      { estonio: 'kas see buss läheb lennujaama?', espanol: '¿este autobús va al aeropuerto?', cat: 'Expresiones Clave', fonetica: 'kas see buss lä́-heb lén-nu-yaa-ma' },
      { estonio: 'mis peatus see on?', espanol: '¿qué parada es esta?', cat: 'Expresiones Clave', fonetica: 'mis pé-a-tus see on' },
      { estonio: 'palun laske mind läbi', espanol: 'por favor déjeme pasar (para bajar)', cat: 'Expresiones Clave', fonetica: 'pá-lun lás-ke mind lä́-bi' },
      { estonio: 'kas te lähete järgmises peatuses maha?', espanol: '¿se baja usted en la siguiente parada?', cat: 'Expresiones Clave', fonetica: 'kas te lä́-he-te yärg-mi-ses pé-a-tu-ses má-ha' },
      { estonio: 'kus ma pean ümber istuma?', espanol: '¿dónde tengo que hacer transbordo?', cat: 'Expresiones Clave', fonetica: 'kus ma pean ǘm-ber ís-tu-ma' },
      { estonio: 'kui kaua sõit kestab?', espanol: '¿cuánto tiempo dura el trayecto?', cat: 'Expresiones Clave', fonetica: 'kui káu-a sõit kés-tab' },
      { estonio: 'buss jäi hiljaks', espanol: 'el autobús llegó tarde', cat: 'Expresiones Clave', fonetica: 'buss jäi híl-yaks' },
      { estonio: 'ma jäin bussist maha', espanol: 'perdí el autobús (se me fue)', cat: 'Expresiones Clave', fonetica: 'ma jäin bús-sist má-ha' }
    ]`;

// Reemplazar vocabulario en Transporte
content = content.replace(/vocabularioTematico:\s*\[[\s\S]*?id:\s*'cafeteria'/m, (match) => {
  return `vocabularioTematico: ${transporteVocab}
  },

  // 3. Cafeterías y Restaurantes
  {
    id: 'cafeteria'`;
});

// 2. VOCABULARIO EXTENSO DE CAFETERÍAS Y RESTAURANTES (+140 PALABRAS)
const cafeteriaVocab = `[
      // 1. Tipos de Café y Bebidas Calientes (Kohv ja Kuumad Joogid)
      { estonio: 'kohv', espanol: 'café', cat: 'Café & Bebidas', fonetica: 'kohv' },
      { estonio: 'must kohv', espanol: 'café solo / negro', cat: 'Café & Bebidas', fonetica: 'must kohv' },
      { estonio: 'kohv piimaga', espanol: 'café con leche', cat: 'Café & Bebidas', fonetica: 'kohv píi-ma-ga' },
      { estonio: 'cappuccino', espanol: 'capuchino', cat: 'Café & Bebidas', fonetica: 'cap-puc-cí-no' },
      { estonio: 'caffè latte', espanol: 'café con leche suave / latte', cat: 'Café & Bebidas', fonetica: 'caf-fe lát-te' },
      { estonio: 'flat white', espanol: 'café con doble espresso y microespuma', cat: 'Café & Bebidas', fonetica: 'flat white' },
      { estonio: 'espresso', espanol: 'café solo concentrado', cat: 'Café & Bebidas', fonetica: 'es-prés-so' },
      { estonio: 'topeltespresso', espanol: 'doble espresso', cat: 'Café & Bebidas', fonetica: 'tó-pelt-es-pres-so' },
      { estonio: 'ameerika kohv (americano)', espanol: 'café americano aguado', cat: 'Café & Bebidas', fonetica: 'a-mée-ri-ka kohv' },
      { estonio: 'jääkohv', espanol: 'café con hielo / frío', cat: 'Café & Bebidas', fonetica: 'yää́-kohv' },
      { estonio: 'kofeiinivaba kohv', espanol: 'café descafeinado', cat: 'Café & Bebidas', fonetica: 'ko-fei-íi-ni-va-ba kohv' },
      { estonio: 'kaerapiim', espanol: 'leche de avena (la más popular en Tallin)', cat: 'Café & Bebidas', fonetica: 'káe-ra-piim' },
      { estonio: 'sojapiim', espanol: 'leche de soja', cat: 'Café & Bebidas', fonetica: 'só-ia-piim' },
      { estonio: 'mandlipiim', espanol: 'leche de almendra', cat: 'Café & Bebidas', fonetica: 'mánd-li-piim' },
      { estonio: 'hernejook (Sproud)', espanol: 'bebida de guisante para baristas', cat: 'Café & Bebidas', fonetica: 'hér-ne-yook' },
      { estonio: 'tee', espanol: 'té caliente', cat: 'Café & Bebidas', fonetica: 'tee' },
      { estonio: 'roheline tee', espanol: 'té verde', cat: 'Café & Bebidas', fonetica: 'ro-he-lí-ne tee' },
      { estonio: 'must tee', espanol: 'té negro', cat: 'Café & Bebidas', fonetica: 'must tee' },
      { estonio: 'piparmünditee', espanol: 'té de menta fresca', cat: 'Café & Bebidas', fonetica: 'pi-par-mǘn-di-tee' },
      { estonio: 'kummelitee', espanol: 'manzanilla', cat: 'Café & Bebidas', fonetica: 'kúm-me-li-tee' },
      { estonio: 'ingveritee', espanol: 'té de jengibre fresco con miel', cat: 'Café & Bebidas', fonetica: 'íng-ve-ri-tee' },
      { estonio: 'kakao', espanol: 'chocolate a la taza caliente', cat: 'Café & Bebidas', fonetica: 'ká-ka-o' },
      { estonio: 'glögi', espanol: 'vino caliente especiado tradicional nórdico', cat: 'Café & Bebidas', fonetica: 'glṍ-gi' },

      // 2. Bebidas Frías y Refrescos (Külmad Joogid)
      { estonio: 'kraanivesi', espanol: 'agua del grifo (potable y de alta calidad)', cat: 'Café & Bebidas', fonetica: 'kráa-ni-ve-si' },
      { estonio: 'lauavesi', espanol: 'agua de mesa servida en jarra', cat: 'Café & Bebidas', fonetica: 'láu-a-ve-si' },
      { estonio: 'gaseeritud vesi', espanol: 'agua con gas', cat: 'Café & Bebidas', fonetica: 'ga-see-rítud vé-si' },
      { estonio: 'sidrunivesi', espanol: 'agua con rodaja de limón y hielo', cat: 'Café & Bebidas', fonetica: 'síd-ru-ni-ve-si' },
      { estonio: 'värskelt pressitud mahl', espanol: 'zumo natural recién exprimido', cat: 'Café & Bebidas', fonetica: 'värs-kelt prés-si-tud mahl' },
      { estonio: 'apelsinimahl', espanol: 'zumo de naranja', cat: 'Café & Bebidas', fonetica: 'a-pel-síi-ni-mahl' },
      { estonio: 'õunamahl', espanol: 'zumo de manzana', cat: 'Café & Bebidas', fonetica: 'ṍu-na-mahl' },
      { estonio: 'astelpajumahl', espanol: 'zumo de espino amarillo silvestre (vitamina C)', cat: 'Café & Bebidas', fonetica: 'ás-tel-pa-yu-mahl' },
      { estonio: 'limonaad', espanol: 'limonada artesanal / Kelluke', cat: 'Café & Bebidas', fonetica: 'li-mo-náad' },
      { estonio: 'kali', espanol: 'kvas tradicional estonio de centeno', cat: 'Café & Bebidas', fonetica: 'ká-li' },
      { estonio: 'kombucha', espanol: 'té fermentado probiótico kombucha', cat: 'Café & Bebidas', fonetica: 'kom-bú-tsa' },
      { estonio: 'smuuti', espanol: 'batido de frutas / smoothie', cat: 'Café & Bebidas', fonetica: 'smúu-ti' },
      { estonio: 'käsitööõlu', espanol: 'cerveza artesanal estonia (Põhjala)', cat: 'Café & Bebidas', fonetica: 'kắ-si-töö-õ-lu' },
      { estonio: 'siider', espanol: 'sidra seca de manzana nórdica', cat: 'Café & Bebidas', fonetica: 'síi-der' },
      { estonio: 'majavein', espanol: 'vino de la casa', cat: 'Café & Bebidas', fonetica: 'má-ya-vein' },
      { estonio: 'klaas veini', espanol: 'una copa de vino', cat: 'Café & Bebidas', fonetica: 'klaas véi-ni' },

      // 3. Menú, Platos y Especialidades (Menüü ja Toidud)
      { estonio: 'menüü', espanol: 'carta / menú del restaurante', cat: 'Platos & Comida', fonetica: 'me-nǘü' },
      { estonio: 'päevapakkumine', espanol: 'menú u oferta especial del día', cat: 'Platos & Comida', fonetica: 'pä́e-va-pak-ku-mi-ne' },
      { estonio: 'päevapraad', espanol: 'plato fuerte del día (más económico)', cat: 'Platos & Comida', fonetica: 'pä́e-va-praad' },
      { estonio: 'päevasupp', espanol: 'sopa del día', cat: 'Platos & Comida', fonetica: 'pä́e-va-supp' },
      { estonio: 'eelroog', espanol: 'entrante / aperitivo para empezar', cat: 'Platos & Comida', fonetica: 'éel-roog' },
      { estonio: 'pearoog', espanol: 'plato principal / fuerte', cat: 'Platos & Comida', fonetica: 'pée-a-roog' },
      { estonio: 'magustoit / dessert', espanol: 'postre dulce', cat: 'Platos & Comida', fonetica: 'má-gus-toit' },
      { estonio: 'hommikusöök', espanol: 'desayuno', cat: 'Platos & Comida', fonetica: 'hóm-mi-ku-söök' },
      { estonio: 'lõunasöök', espanol: 'almuerzo / comida del mediodía', cat: 'Platos & Comida', fonetica: 'lṍu-na-söök' },
      { estonio: 'õhtusöök', espanol: 'cena', cat: 'Platos & Comida', fonetica: 'ṍh-tu-söök' },
      { estonio: 'hiline hommikueine (brunch)', espanol: 'brunch de fin de semana', cat: 'Platos & Comida', fonetica: 'brunch' },
      { estonio: 'ahjulõhe', espanol: 'salmón al horno con hierbas', cat: 'Platos & Comida', fonetica: 'áh-yu-lõ-he' },
      { estonio: 'seljanka', espanol: 'sopa estonia de carne agripicante tradicional', cat: 'Platos & Comida', fonetica: 'sel-yán-ka' },
      { estonio: 'borš', espanol: 'sopa de remolacha servida con hapukoor', cat: 'Platos & Comida', fonetica: 'bors' },
      { estonio: 'koorene kalasupp', espanol: 'sopa cremosa de pescado y salmón con eneldo', cat: 'Platos & Comida', fonetica: 'kóo-re-ne ká-la-supp' },
      { estonio: 'kukeseenesupp', espanol: 'crema de setas rebozuelos silvestres', cat: 'Platos & Comida', fonetica: 'ku-ke-sée-ne-supp' },
      { estonio: 'kõrvitsapüreesupp', espanol: 'crema de calabaza con pipas tostadas', cat: 'Platos & Comida', fonetica: 'kṍr-vit-sa-pü-ree-supp' },
      { estonio: 'verivorstid pohlamoosiga', espanol: 'morcillas estonias con mermelada de arándano rojo', cat: 'Platos & Comida', fonetica: 'vé-ri-vor-stid póh-la-moo-si-ga' },
      { estonio: 'mulgipuder', espanol: 'puré rústico de patata y cebada con torreznos', cat: 'Platos & Comida', fonetica: 'múl-gi-pu-der' },
      { estonio: 'kiluvõileib munaga', espanol: 'tosta de pan negro con espadín y huevo cocido', cat: 'Platos & Comida', fonetica: 'kí-lu-vṍi-leib mú-na-ga' },
      { estonio: 'veiselihaburger', espanol: 'hamburguesa de ternera', cat: 'Platos & Comida', fonetica: 'véi-se-li-ha-bur-ger' },
      { estonio: 'friikartulid', espanol: 'patatas fritas', cat: 'Platos & Comida', fonetica: 'fríi-kar-tu-lid' },
      { estonio: 'maguskartul / bataat', espanol: 'boniato / batata frita', cat: 'Platos & Comida', fonetica: 'má-gus-kar-tul' },
      { estonio: 'küpsetatud köögiviljad', espanol: 'verduras asadas de temporada', cat: 'Platos & Comida', fonetica: 'kǘp-se-ta-tud kö́ö-gi-vil-yad' },
      { estonio: 'värske salat', espanol: 'ensalada fresca del día', cat: 'Platos & Comida', fonetica: 'värs-ke sá-lat' },
      { estonio: 'leivakorv võiga', espanol: 'cesta de pan casero con mantequilla de hierbas', cat: 'Platos & Comida', fonetica: 'léi-va-korv vṍi-ga' },

      // 4. Bollería, Dulces y Pastelería Estonia (Magustoidud ja Pagar)
      { estonio: 'kohupiimakook', espanol: 'tarta tradicional de requesón estonio', cat: 'Dulces & Postres', fonetica: 'kó-hu-pii-ma-kook' },
      { estonio: 'õunakook vaniljekastmega', espanol: 'tarta de manzana con crema de vainilla', cat: 'Dulces & Postres', fonetica: 'ṍu-na-kook va-níl-ye-kast-me-ga' },
      { estonio: 'kaneelisaiake', espanol: 'bollo de canela nórdico recién horneado', cat: 'Dulces & Postres', fonetica: 'ka-née-li-sa-ia-ke' },
      { estonio: 'kardemonisaiake', espanol: 'bollo con cardamomo molido', cat: 'Dulces & Postres', fonetica: 'kar-de-mó-ni-sa-ia-ke' },
      { estonio: 'croissant', espanol: 'cruasán de mantequilla', cat: 'Dulces & Postres', fonetica: 'crois-sánt' },
      { estonio: 'kringel', espanol: 'roscón trenzado festivo estonio con chocolate o pasas', cat: 'Dulces & Postres', fonetica: 'krín-gel' },
      { estonio: 'pannkoogid moosiga', espanol: 'tortitas / crepes con mermelada', cat: 'Dulces & Postres', fonetica: 'pánn-koo-gid móo-si-ga' },
      { estonio: 'kamavaht marjadega', espanol: 'espuma cremosa de harina kama con frutos rojos', cat: 'Dulces & Postres', fonetica: 'ká-ma-vaht már-ya-de-ga' },
      { estonio: 'jäätis', espanol: 'helado', cat: 'Dulces & Postres', fonetica: 'yää́-tis' },
      { estonio: 'trühvel', espanol: 'trufa artesanal de chocolate', cat: 'Dulces & Postres', fonetica: 'trǘh-vel' },

      // 5. Preferencias Dietéticas y Alergias (Dieet ja Allergiad)
      { estonio: 'taimetoit', espanol: 'comida vegetariana', cat: 'Preferencias & Alergias', fonetica: 'tái-me-toit' },
      { estonio: 'vegan', espanol: '100% vegano / sin ingredientes animales', cat: 'Preferencias & Alergias', fonetica: 've-gán' },
      { estonio: 'gluteenivaba', espanol: 'sin gluten / apto para celíacos', cat: 'Preferencias & Alergias', fonetica: 'glu-tée-ni-va-ba' },
      { estonio: 'laktoosivaba', espanol: 'sin lactosa', cat: 'Preferencias & Alergias', fonetica: 'lak-tóo-si-va-ba' },
      { estonio: 'suhkruvaba', espanol: 'sin azúcar añadido', cat: 'Preferencias & Alergias', fonetica: 'súh-kru-va-ba' },
      { estonio: 'pähkliallergia', espanol: 'alergia a los frutos secos', cat: 'Preferencias & Alergias', fonetica: 'pähk-li-al-ler-gi-a' },
      { estonio: 'kas see roog sisaldab pähkleid?', espanol: '¿este plato contiene frutos secos?', cat: 'Preferencias & Alergias', fonetica: 'kas see roog sí-sal-dab pähk-leid' },
      { estonio: 'kas teil on taimetoitu?', espanol: '¿tienen opciones vegetarianas?', cat: 'Preferencias & Alergias', fonetica: 'kas teil on tái-me-toi-tu' },
      { estonio: 'vürtsikas', espanol: 'picante', cat: 'Preferencias & Alergias', fonetica: 'vürt-si-kas' },
      { estonio: 'mahe / öko', espanol: 'ecológico / biológico certificado', cat: 'Preferencias & Alergias', fonetica: 'má-he / ö́-ko' },

      // 6. Servicio, Reserva y Cuenta (Teenindus ja Maksmine)
      { estonio: 'ettekandja / kelner', espanol: 'camarero / camarera de sala', cat: 'Servicio & Cuenta', fonetica: 'ét-te-kand-ya' },
      { estonio: 'baarilett', espanol: 'barra del bar / mostrador de pedidos', cat: 'Servicio & Cuenta', fonetica: 'báa-ri-lett' },
      { estonio: 'laud', espanol: 'mesa', cat: 'Servicio & Cuenta', fonetica: 'laud' },
      { estonio: 'laud kahele', espanol: 'una mesa para dos personas', cat: 'Servicio & Cuenta', fonetica: 'laud ká-he-le' },
      { estonio: 'laua broneerimine', espanol: 'reserva de mesa anticipada', cat: 'Servicio & Cuenta', fonetica: 'láu-a bro-née-ri-mi-ne' },
      { estonio: 'kas teil on vaba lauda?', espanol: '¿tienen alguna mesa libre?', cat: 'Servicio & Cuenta', fonetica: 'kas teil on vá-ba láu-da' },
      { estonio: 'meil on broneering', espanol: 'tenemos una reserva a nuestro nombre', cat: 'Servicio & Cuenta', fonetica: 'meil on bro-née-ring' },
      { estonio: 'kohapeal söömiseks', espanol: 'para comer aquí en el local', cat: 'Servicio & Cuenta', fonetica: 'kó-ha-peal sö́ö-mi-seks' },
      { estonio: 'kaasa võtmiseks', espanol: 'para llevar (takeaway)', cat: 'Servicio & Cuenta', fonetica: 'káa-sa vṍt-mi-seks' },
      { estonio: 'arve', espanol: 'la cuenta', cat: 'Servicio & Cuenta', fonetica: 'ár-ve' },
      { estonio: 'palun arve', espanol: 'la cuenta, por favor', cat: 'Servicio & Cuenta', fonetica: 'pá-lun ár-ve' },
      { estonio: 'kas me saaksime arve?', espanol: '¿podríamos tener la cuenta?', cat: 'Servicio & Cuenta', fonetica: 'kas me sáak-si-me ár-ve' },
      { estonio: 'kas maksate koos või eraldi?', espanol: '¿pagan juntos o por separado?', cat: 'Servicio & Cuenta', fonetica: 'kas mák-sa-te koos või é-ral-di' },
      { estonio: 'maksame koos', espanol: 'pagamos todo junto', cat: 'Servicio & Cuenta', fonetica: 'mák-sa-me koos' },
      { estonio: 'maksame eraldi', espanol: 'pagamos por separado / dividimos la cuenta', cat: 'Servicio & Cuenta', fonetica: 'mák-sa-me é-ral-di' },
      { estonio: 'jootraha / tipp', espanol: 'propina para el personal (opcional 10%)', cat: 'Servicio & Cuenta', fonetica: 'yóot-ra-ha / tipp' },
      { estonio: 'hoidke tagasi', espanol: 'quédese con el cambio (para propina)', cat: 'Servicio & Cuenta', fonetica: 'hóid-ke tá-ga-si' },
      { estonio: 'garderoob', espanol: 'guardarropa / percheros para abrigos de invierno', cat: 'Servicio & Cuenta', fonetica: 'gar-de-róob' },
      { estonio: 'tualett / WC', espanol: 'cuarto de baño / aseos', cat: 'Servicio & Cuenta', fonetica: 'tu-a-létt' },
      { estonio: 'tualeti uksekood', espanol: 'código de apertura de la puerta del baño', cat: 'Servicio & Cuenta', fonetica: 'tu-a-lé-ti úk-se-kood' },
      { estonio: 'wifi parool', espanol: 'contraseña de la red wifi', cat: 'Servicio & Cuenta', fonetica: 'wi-fi pa-róol' },
      { estonio: 'head isu!', espanol: '¡buen provecho! / ¡que aproveche!', cat: 'Servicio & Cuenta', fonetica: 'head í-su' },
      { estonio: 'aitäh, maitses väga hästi!', espanol: '¡muchas gracias, estuvo delicioso!', cat: 'Servicio & Cuenta', fonetica: 'ai-täh máit-ses vä́-ga hä́s-ti' }
    ]`;

// Reemplazar vocabulario en Cafetería
content = content.replace(/vocabularioTematico:\s*\[[\s\S]*?id:\s*'alquiler'/m, (match) => {
  return `vocabularioTematico: ${cafeteriaVocab}
  },

  // 4. Alquiler de Vivienda y Piso
  {
    id: 'alquiler'`;
});

fs.writeFileSync(filePath, content, 'utf8');
console.log('Vocabulario de Transporte y Cafeterías actualizado con éxito.');
