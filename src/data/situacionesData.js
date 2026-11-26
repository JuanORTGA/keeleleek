// Catálogo maestro de Situaciones Reales (Elu Eestis) para Keeleleek
// Estructura canónica con personajes animados, diálogos completos multietapa,
// práctica oral interactiva y bancos de vocabulario clasificados por subcategorías

export const SITUACIONES_CATALOGO = [
  {
    "id": "supermarket",
    "slug": "supermarket",
    "titulo": "En el Supermercado",
    "titulo_estonio": "Poes käimine",
    "subtitulo": "Selver, Rimi, Prisma, Maxima",
    "descripcion": "Frases indispensables para pagar en caja, solicitar bolsas, pedir tíquet, buscar productos frescos y navegar por los pasillos.",
    "categoria": "Cotidiano",
    "nivel": "A1",
    "bg": "#262D35",
    "text": "#FFFFFF",
    "pillBg": "#FFFFFF",
    "pillText": "#0F172A",
    "personajes": [
      {
        "id": "kertu",
        "nombre": "Kertu",
        "rol": "Kassapidaja (Cajera de Selver)",
        "avatar": "👩🏼",
        "colorBadge": "bg-amber-100 text-amber-800 border-amber-300",
        "descripcion": "Amable, eficiente y habla en tono natural de caja estonia."
      },
      {
        "id": "kaspar",
        "nombre": "Kaspar",
        "rol": "Ostja (Estudiante / Comprador)",
        "avatar": "👨🏻‍💻",
        "colorBadge": "bg-sky-100 text-sky-800 border-sky-300",
        "descripcion": "Estudiante aprendiendo estonio que hace su compra semanal en Tallin."
      },
      {
        "id": "marko",
        "nombre": "Marko",
        "rol": "Saalitöötaja (Encargado de pasillo / Reponedor)",
        "avatar": "🧑🏽",
        "colorBadge": "bg-emerald-100 text-emerald-800 border-emerald-300",
        "descripcion": "Ayuda a ubicar productos en los estantes y secciones de la tienda."
      }
    ],
    "dialogo": [
      {
        "id": 1,
        "etapa": "En el pasillo (Küsimus saalis)",
        "personajeId": "kaspar",
        "estonio": "Vabandage, kus asuvad piimatooted ja munad?",
        "espanol": "Disculpe, ¿dónde se encuentran los productos lácteos y los huevos?",
        "audioPista": "Disculpe para llamar la atención: Vabandage"
      },
      {
        "id": 2,
        "etapa": "En el pasillo (Küsimus saalis)",
        "personajeId": "marko",
        "estonio": "Tere! Piim ja munad on otse edasi, kolmandas vahes vasakul.",
        "espanol": "¡Hola! La leche y los huevos están recto hacia adelante, en el tercer pasillo a la izquierda.",
        "audioPista": "Tercer pasillo a la izquierda: kolmandas vahes vasakul"
      },
      {
        "id": 3,
        "etapa": "En el pasillo (Küsimus saalis)",
        "personajeId": "kaspar",
        "estonio": "Suur tänu teile abi eest!",
        "espanol": "¡Muchas gracias a usted por la ayuda!",
        "audioPista": "Fórmula de cortesía: Suur tänu"
      },
      {
        "id": 4,
        "etapa": "En el pasillo (Küsimus saalis)",
        "personajeId": "marko",
        "estonio": "Võtke heaks! Kas soovite ka ostukorvi või käru?",
        "espanol": "¡De nada! ¿Desea también una cesta o un carrito?",
        "audioPista": "Võtke heaks = De nada / Con gusto"
      },
      {
        "id": 5,
        "etapa": "En la caja (Kassas)",
        "personajeId": "kertu",
        "estonio": "Tere päevast! Kas teil on Selveri Partnerkaart või Rimi kaart?",
        "espanol": "¡Buenas tardes! ¿Tiene tarjeta de cliente Partnerkaart o tarjeta Rimi?",
        "audioPista": "Pregunta universal en cajas estonias: Kas teil on..."
      },
      {
        "id": 6,
        "etapa": "En la caja (Kassas)",
        "personajeId": "kaspar",
        "estonio": "Jah, mul on Partnerkaart telefonis äpis olemas.",
        "espanol": "Sí, tengo la Partnerkaart en la aplicación de mi teléfono.",
        "audioPista": "Tener algo: Mul on..."
      },
      {
        "id": 7,
        "etapa": "En la caja (Kassas)",
        "personajeId": "kertu",
        "estonio": "Väga hea, skannige see siit ekraani alt. Kas soovite kilekotti või paberkotti?",
        "espanol": "Muy bien, escanéela por debajo de esta pantalla. ¿Desea bolsa de plástico o bolsa de papel?",
        "audioPista": "Kilekott = bolsa de plástico, paberkott = de papel"
      },
      {
        "id": 8,
        "etapa": "En la caja (Kassas)",
        "personajeId": "kaspar",
        "estonio": "Palun üks paberkott, ja need banaanid on juba kaalutud.",
        "espanol": "Una bolsa de papel, por favor, y estos plátanos ya están pesados.",
        "audioPista": "Kaalutud = pesados en balanza"
      },
      {
        "id": 9,
        "etapa": "Pago y despedida (Maksmine)",
        "personajeId": "kertu",
        "estonio": "Kokku on kakskümmend neli eurot ja viiskümmend senti. Kas maksate kaardiga või sularahas?",
        "espanol": "En total son 24 euros con 50 céntimos. ¿Paga con tarjeta o en efectivo?",
        "audioPista": "Kaardiga = con tarjeta, sularahas = en efectivo"
      },
      {
        "id": 10,
        "etapa": "Pago y despedida (Maksmine)",
        "personajeId": "kaspar",
        "estonio": "Maksan viipekaardiga. Kas ma võin viibata?",
        "espanol": "Pago con tarjeta contactless. ¿Puedo acercar la tarjeta?",
        "audioPista": "Viipama / viibata = pagar sin contacto"
      },
      {
        "id": 11,
        "etapa": "Pago y despedida (Maksmine)",
        "personajeId": "kertu",
        "estonio": "Jah, muidugi, asetage kaart terminalile. Tehing on heaks kiidetud. Kas soovite tšekki?",
        "espanol": "Sí, por supuesto, coloque la tarjeta en la terminal. Transacción aprobada. ¿Desea el recibo?",
        "audioPista": "Tšekk = tíquet o recibo de compra"
      },
      {
        "id": 12,
        "etapa": "Pago y despedida (Maksmine)",
        "personajeId": "kaspar",
        "estonio": "Ei ole vaja, mul on e-tšekk. Aitäh ja ilusat päeva jätku!",
        "espanol": "No hace falta, tengo tíquet digital. ¡Gracias y que tenga un buen día!",
        "audioPista": "Despedida cordial estonia: Ilusat päeva jätku!"
      },
      {
        "id": 13,
        "etapa": "Pago y despedida (Maksmine)",
        "personajeId": "kertu",
        "estonio": "Aitäh teilegi, kena päeva ja peatse jällenägemiseni!",
        "espanol": "¡A usted también, buen día y hasta pronto!",
        "audioPista": "Kena päeva = Que pase un buen día"
      }
    ],
    "vocabularioTematico": [
      {
        "estonio": "kassa",
        "espanol": "caja registradora",
        "cat": "Caja & Tienda",
        "fonetica": "kás-sa"
      },
      {
        "estonio": "kassapidaja",
        "espanol": "cajero / cajera",
        "cat": "Caja & Tienda",
        "fonetica": "kás-sa-pi-da-ya"
      },
      {
        "estonio": "ostukorv",
        "espanol": "cesta de la compra",
        "cat": "Caja & Tienda",
        "fonetica": "óst-u-korv"
      },
      {
        "estonio": "ostukäru",
        "espanol": "carrito de la compra",
        "cat": "Caja & Tienda",
        "fonetica": "óst-u-kä-ru"
      },
      {
        "estonio": "kilekott",
        "espanol": "bolsa de plástico",
        "cat": "Caja & Tienda",
        "fonetica": "kí-le-kott"
      },
      {
        "estonio": "paberkott",
        "espanol": "bolsa de papel",
        "cat": "Caja & Tienda",
        "fonetica": "pá-ber-kott"
      },
      {
        "estonio": "riidest kott",
        "espanol": "bolsa de tela reutilizable",
        "cat": "Caja & Tienda",
        "fonetica": "ríi-dest kott"
      },
      {
        "estonio": "tšekk",
        "espanol": "tíquet de compra / recibo",
        "cat": "Caja & Tienda",
        "fonetica": "tsekk"
      },
      {
        "estonio": "kliendikaart",
        "espanol": "tarjeta de cliente / fidelidad",
        "cat": "Caja & Tienda",
        "fonetica": "klí-en-di-kaart"
      },
      {
        "estonio": "soodustus",
        "espanol": "descuento / rebaja",
        "cat": "Caja & Tienda",
        "fonetica": "sóo-dus-tus"
      },
      {
        "estonio": "hinnasilt",
        "espanol": "etiqueta de precio",
        "cat": "Caja & Tienda",
        "fonetica": "hín-na-silt"
      },
      {
        "estonio": "triipkood",
        "espanol": "código de barras",
        "cat": "Caja & Tienda",
        "fonetica": "tríip-kood"
      },
      {
        "estonio": "iseteeninduskassa",
        "espanol": "caja de autocobro (self-service)",
        "cat": "Caja & Tienda",
        "fonetica": "í-se-tee-nin-dus-kas-sa"
      },
      {
        "estonio": "pult",
        "espanol": "lector portátil / escáner de compra",
        "cat": "Caja & Tienda",
        "fonetica": "pult"
      },
      {
        "estonio": "kaal",
        "espanol": "báscula / balanza de pesaje",
        "cat": "Caja & Tienda",
        "fonetica": "kaal"
      },
      {
        "estonio": "kaaluma",
        "espanol": "pesar (en la balanza)",
        "cat": "Caja & Tienda",
        "fonetica": "káa-lu-ma"
      },
      {
        "estonio": "riiul",
        "espanol": "estante / balda",
        "cat": "Caja & Tienda",
        "fonetica": "ríi-ul"
      },
      {
        "estonio": "vahekäik",
        "espanol": "pasillo del supermercado",
        "cat": "Caja & Tienda",
        "fonetica": "vá-he-käik"
      },
      {
        "estonio": "külmlett",
        "espanol": "mostrador refrigerado / nevera",
        "cat": "Caja & Tienda",
        "fonetica": "külm-lett"
      },
      {
        "estonio": "sügavkülmik",
        "espanol": "congelador",
        "cat": "Caja & Tienda",
        "fonetica": "sǘ-gav-kül-mik"
      },
      {
        "estonio": "makseterminal",
        "espanol": "datáfono / terminal de pago",
        "cat": "Caja & Tienda",
        "fonetica": "mák-se-ter-mi-nal"
      },
      {
        "estonio": "sularaha",
        "espanol": "dinero en efectivo",
        "cat": "Caja & Tienda",
        "fonetica": "sú-la-ra-ha"
      },
      {
        "estonio": "pangakaart",
        "espanol": "tarjeta bancaria",
        "cat": "Caja & Tienda",
        "fonetica": "pán-ga-kaart"
      },
      {
        "estonio": "tagastus",
        "espanol": "devolución de producto",
        "cat": "Caja & Tienda",
        "fonetica": "tá-gas-tus"
      },
      {
        "estonio": "taaraautomaat",
        "espanol": "máquina de reciclaje de botellas",
        "cat": "Caja & Tienda",
        "fonetica": "táa-ra-au-to-maat"
      },
      {
        "estonio": "piim",
        "espanol": "leche",
        "cat": "Lácteos & Huevos",
        "fonetica": "piim"
      },
      {
        "estonio": "täispiim",
        "espanol": "leche entera",
        "cat": "Lácteos & Huevos",
        "fonetica": "tä́is-piim"
      },
      {
        "estonio": "rasvatu piim",
        "espanol": "leche desnatada",
        "cat": "Lácteos & Huevos",
        "fonetica": "rás-va-tu piim"
      },
      {
        "estonio": "kaerapiim",
        "espanol": "leche de avena",
        "cat": "Lácteos & Huevos",
        "fonetica": "káe-ra-piim"
      },
      {
        "estonio": "mandlipiim",
        "espanol": "leche de almendras",
        "cat": "Lácteos & Huevos",
        "fonetica": "mánd-li-piim"
      },
      {
        "estonio": "juust",
        "espanol": "queso",
        "cat": "Lácteos & Huevos",
        "fonetica": "yuust"
      },
      {
        "estonio": "riivjuust",
        "espanol": "queso rallado",
        "cat": "Lácteos & Huevos",
        "fonetica": "ríiv-yuust"
      },
      {
        "estonio": "või",
        "espanol": "mantequilla",
        "cat": "Lácteos & Huevos",
        "fonetica": "või"
      },
      {
        "estonio": "hapukoor",
        "espanol": "crema agria (típica estonia)",
        "cat": "Lácteos & Huevos",
        "fonetica": "há-pu-koor"
      },
      {
        "estonio": "vahukoor",
        "espanol": "nata para montar",
        "cat": "Lácteos & Huevos",
        "fonetica": "vá-hu-koor"
      },
      {
        "estonio": "kohupiim",
        "espanol": "requesón / quark estonio",
        "cat": "Lácteos & Huevos",
        "fonetica": "kó-hu-piim"
      },
      {
        "estonio": "kohuke",
        "espanol": "dulce de requesón bañado en chocolate",
        "cat": "Lácteos & Huevos",
        "fonetica": "kó-hu-ke"
      },
      {
        "estonio": "jogurt",
        "espanol": "yogur",
        "cat": "Lácteos & Huevos",
        "fonetica": "yó-gurt"
      },
      {
        "estonio": "keefir",
        "espanol": "kéfir estonio",
        "cat": "Lácteos & Huevos",
        "fonetica": "kée-fir"
      },
      {
        "estonio": "pett",
        "espanol": "suero de mantequilla",
        "cat": "Lácteos & Huevos",
        "fonetica": "pett"
      },
      {
        "estonio": "munad",
        "espanol": "huevos",
        "cat": "Lácteos & Huevos",
        "fonetica": "mú-nad"
      },
      {
        "estonio": "vutimunad",
        "espanol": "huevos de codorniz",
        "cat": "Lácteos & Huevos",
        "fonetica": "vú-ti-mu-nad"
      },
      {
        "estonio": "toorjuust",
        "espanol": "queso crema para untar",
        "cat": "Lácteos & Huevos",
        "fonetica": "tóor-yuust"
      },
      {
        "estonio": "kodujuust",
        "espanol": "queso cottage / requesón granulado",
        "cat": "Lácteos & Huevos",
        "fonetica": "kó-du-yuust"
      },
      {
        "estonio": "kondenspiim",
        "espanol": "leche condensada",
        "cat": "Lácteos & Huevos",
        "fonetica": "kón-dens-piim"
      },
      {
        "estonio": "leib",
        "espanol": "pan negro de centeno estonio",
        "cat": "Panadería & Granos",
        "fonetica": "leib"
      },
      {
        "estonio": "must leib",
        "espanol": "pan negro tradicional",
        "cat": "Panadería & Granos",
        "fonetica": "must leib"
      },
      {
        "estonio": "sai",
        "espanol": "pan blanco / barra de pan",
        "cat": "Panadería & Granos",
        "fonetica": "sai"
      },
      {
        "estonio": "sepik",
        "espanol": "pan semi-integral de trigo",
        "cat": "Panadería & Granos",
        "fonetica": "sé-pik"
      },
      {
        "estonio": "pirukas",
        "espanol": "empanadilla tradicional estonia",
        "cat": "Panadería & Granos",
        "fonetica": "pí-ru-kas"
      },
      {
        "estonio": "lihapirukas",
        "espanol": "empanadilla de carne",
        "cat": "Panadería & Granos",
        "fonetica": "lí-ha-pi-ru-kas"
      },
      {
        "estonio": "kapsapirukas",
        "espanol": "empanadilla de col",
        "cat": "Panadería & Granos",
        "fonetica": "káp-sa-pi-ru-kas"
      },
      {
        "estonio": "saiake",
        "espanol": "bollo dulce / pastelito",
        "cat": "Panadería & Granos",
        "fonetica": "sá-ia-ke"
      },
      {
        "estonio": "kaneelisai",
        "espanol": "rollo de canela estonio",
        "cat": "Panadería & Granos",
        "fonetica": "ka-née-li-sai"
      },
      {
        "estonio": "küpsised",
        "espanol": "galletas",
        "cat": "Panadería & Granos",
        "fonetica": "kǘp-si-sed"
      },
      {
        "estonio": "jahu",
        "espanol": "harina",
        "cat": "Panadería & Granos",
        "fonetica": "yá-hu"
      },
      {
        "estonio": "nisujahu",
        "espanol": "harina de trigo",
        "cat": "Panadería & Granos",
        "fonetica": "ní-su-ya-hu"
      },
      {
        "estonio": "rukkijahu",
        "espanol": "harina de centeno",
        "cat": "Panadería & Granos",
        "fonetica": "rúk-ki-ya-hu"
      },
      {
        "estonio": "kaerahelbed",
        "espanol": "copos de avena",
        "cat": "Panadería & Granos",
        "fonetica": "káe-ra-hel-bed"
      },
      {
        "estonio": "riis",
        "espanol": "arroz",
        "cat": "Panadería & Granos",
        "fonetica": "riis"
      },
      {
        "estonio": "tatar",
        "espanol": "trigo sarraceno",
        "cat": "Panadería & Granos",
        "fonetica": "tá-tar"
      },
      {
        "estonio": "makaronid",
        "espanol": "macarrones / pasta",
        "cat": "Panadería & Granos",
        "fonetica": "ma-ka-ró-nid"
      },
      {
        "estonio": "õun",
        "espanol": "manzana",
        "cat": "Frutas & Verduras",
        "fonetica": "õun"
      },
      {
        "estonio": "pirn",
        "espanol": "pera",
        "cat": "Frutas & Verduras",
        "fonetica": "pirn"
      },
      {
        "estonio": "banaan",
        "espanol": "plátano",
        "cat": "Frutas & Verduras",
        "fonetica": "ba-náan"
      },
      {
        "estonio": "apelsin",
        "espanol": "naranja",
        "cat": "Frutas & Verduras",
        "fonetica": "a-pel-siin"
      },
      {
        "estonio": "sidrun",
        "espanol": "limón",
        "cat": "Frutas & Verduras",
        "fonetica": "síd-run"
      },
      {
        "estonio": "mandariin",
        "espanol": "mandarina",
        "cat": "Frutas & Verduras",
        "fonetica": "man-da-ríin"
      },
      {
        "estonio": "viinamarjad",
        "espanol": "uvas",
        "cat": "Frutas & Verduras",
        "fonetica": "víi-na-mar-yad"
      },
      {
        "estonio": "maasikad",
        "espanol": "fresas",
        "cat": "Frutas & Verduras",
        "fonetica": "máa-si-kad"
      },
      {
        "estonio": "mustikad",
        "espanol": "arándanos azules nórdicos",
        "cat": "Frutas & Verduras",
        "fonetica": "mús-ti-kad"
      },
      {
        "estonio": "pohlad",
        "espanol": "arándanos rojos silvestres",
        "cat": "Frutas & Verduras",
        "fonetica": "póh-lad"
      },
      {
        "estonio": "kartul",
        "espanol": "patata",
        "cat": "Frutas & Verduras",
        "fonetica": "kár-tul"
      },
      {
        "estonio": "porgand",
        "espanol": "zanahoria",
        "cat": "Frutas & Verduras",
        "fonetica": "pór-gand"
      },
      {
        "estonio": "sibul",
        "espanol": "cebolla",
        "cat": "Frutas & Verduras",
        "fonetica": "sí-bul"
      },
      {
        "estonio": "küüslauk",
        "espanol": "ajo",
        "cat": "Frutas & Verduras",
        "fonetica": "kǘüs-lauk"
      },
      {
        "estonio": "kapsas",
        "espanol": "col / repollo",
        "cat": "Frutas & Verduras",
        "fonetica": "káp-sas"
      },
      {
        "estonio": "hapukapsas",
        "espanol": "chucrut / col fermentada",
        "cat": "Frutas & Verduras",
        "fonetica": "há-pu-kap-sas"
      },
      {
        "estonio": "tomat",
        "espanol": "tomate",
        "cat": "Frutas & Verduras",
        "fonetica": "to-mát"
      },
      {
        "estonio": "kurk",
        "espanol": "pepino",
        "cat": "Frutas & Verduras",
        "fonetica": "kurk"
      },
      {
        "estonio": "hapukurk",
        "espanol": "pepinillo en salmuera",
        "cat": "Frutas & Verduras",
        "fonetica": "há-pu-kurk"
      },
      {
        "estonio": "paprika",
        "espanol": "pimiento",
        "cat": "Frutas & Verduras",
        "fonetica": "páp-ri-ka"
      },
      {
        "estonio": "till",
        "espanol": "eneldo",
        "cat": "Frutas & Verduras",
        "fonetica": "till"
      },
      {
        "estonio": "seened",
        "espanol": "setas / champiñones",
        "cat": "Frutas & Verduras",
        "fonetica": "sée-ned"
      },
      {
        "estonio": "kukeseened",
        "espanol": "rebozuelos silvestres",
        "cat": "Frutas & Verduras",
        "fonetica": "ku-ke-sée-ned"
      },
      {
        "estonio": "kana",
        "espanol": "pollo",
        "cat": "Carnes & Pescados",
        "fonetica": "ká-na"
      },
      {
        "estonio": "kanarind",
        "espanol": "pechuga de pollo",
        "cat": "Carnes & Pescados",
        "fonetica": "ká-na-rind"
      },
      {
        "estonio": "sealiha",
        "espanol": "carne de cerdo",
        "cat": "Carnes & Pescados",
        "fonetica": "sée-a-li-ha"
      },
      {
        "estonio": "veiseliha",
        "espanol": "carne de ternera",
        "cat": "Carnes & Pescados",
        "fonetica": "véi-se-li-ha"
      },
      {
        "estonio": "hakkliha",
        "espanol": "carne picada",
        "cat": "Carnes & Pescados",
        "fonetica": "hákk-li-ha"
      },
      {
        "estonio": "vorst",
        "espanol": "salchicha / embutido",
        "cat": "Carnes & Pescados",
        "fonetica": "vorst"
      },
      {
        "estonio": "suitsuvorst",
        "espanol": "salchichón ahumado",
        "cat": "Carnes & Pescados",
        "fonetica": "súit-su-vorst"
      },
      {
        "estonio": "viinerid",
        "espanol": "salchichas tipo frankfurt",
        "cat": "Carnes & Pescados",
        "fonetica": "víi-ne-rid"
      },
      {
        "estonio": "sink",
        "espanol": "jamón cocido",
        "cat": "Carnes & Pescados",
        "fonetica": "sink"
      },
      {
        "estonio": "kala",
        "espanol": "pescado",
        "cat": "Carnes & Pescados",
        "fonetica": "ká-la"
      },
      {
        "estonio": "lõhe",
        "espanol": "salmón fresco",
        "cat": "Carnes & Pescados",
        "fonetica": "lṍ-he"
      },
      {
        "estonio": "räim",
        "espanol": "arenque del Báltico",
        "cat": "Carnes & Pescados",
        "fonetica": "räim"
      },
      {
        "estonio": "kilu",
        "espanol": "espadín estonio",
        "cat": "Carnes & Pescados",
        "fonetica": "kí-lu"
      },
      {
        "estonio": "vesi",
        "espanol": "agua",
        "cat": "Bebidas & Despensa",
        "fonetica": "vé-si"
      },
      {
        "estonio": "gaseeritud vesi",
        "espanol": "agua con gas",
        "cat": "Bebidas & Despensa",
        "fonetica": "ga-see-rítud vé-si"
      },
      {
        "estonio": "kohv",
        "espanol": "café",
        "cat": "Bebidas & Despensa",
        "fonetica": "kohv"
      },
      {
        "estonio": "tee",
        "espanol": "té",
        "cat": "Bebidas & Despensa",
        "fonetica": "tee"
      },
      {
        "estonio": "suhkur",
        "espanol": "azúcar",
        "cat": "Bebidas & Despensa",
        "fonetica": "súh-kur"
      },
      {
        "estonio": "sool",
        "espanol": "sal",
        "cat": "Bebidas & Despensa",
        "fonetica": "sool"
      },
      {
        "estonio": "õli",
        "espanol": "aceite",
        "cat": "Bebidas & Despensa",
        "fonetica": "ṍ-li"
      },
      {
        "estonio": "šokolaad",
        "espanol": "chocolate (Kalev)",
        "cat": "Bebidas & Despensa",
        "fonetica": "so-ko-láad"
      },
      {
        "estonio": "kommid",
        "espanol": "bombones / caramelos",
        "cat": "Bebidas & Despensa",
        "fonetica": "kóm-mid"
      },
      {
        "estonio": "kali",
        "espanol": "kvas estonio tradicional",
        "cat": "Bebidas & Despensa",
        "fonetica": "ká-li"
      }
    ]
  },
  {
    "id": "transporte",
    "slug": "transporte",
    "titulo": "Transporte Público de Tallin",
    "titulo_estonio": "Ühistransport",
    "subtitulo": "Autobuses, tranvías verdes y Ühiskaart",
    "descripcion": "Validar la tarjeta verde, preguntar por paradas principales y consultar destinos hacia el aeropuerto o el puerto.",
    "categoria": "Ciudad",
    "nivel": "A1",
    "bg": "#3B71CA",
    "text": "#FFFFFF",
    "pillBg": "#FFFFFF",
    "pillText": "#1E3A8A",
    "personajes": [
      {
        "id": "liis",
        "nombre": "Liis",
        "rol": "Reisija (Pasajera local de Tallin)",
        "avatar": "👩🏻",
        "colorBadge": "bg-sky-100 text-sky-800 border-sky-300",
        "descripcion": "Usuaria frecuente del tranvía 4 hacia el aeropuerto."
      },
      {
        "id": "kaspar",
        "nombre": "Kaspar",
        "rol": "Reisija (Estudiante / Turista)",
        "avatar": "👨🏻‍💻",
        "colorBadge": "bg-emerald-100 text-emerald-800 border-emerald-300",
        "descripcion": "Aprende a moverse por Tallin con la tarjeta verde Ühiskaart."
      },
      {
        "id": "bussijuht",
        "nombre": "Andres",
        "rol": "Bussijuht (Conductor de autobús de Tallinna Linnatransport)",
        "avatar": "🧔🏼",
        "colorBadge": "bg-amber-100 text-amber-800 border-amber-300",
        "descripcion": "Conductor atento de la línea 2 al puerto de ferris."
      }
    ],
    "dialogo": [
      {
        "id": 1,
        "etapa": "En la parada (Peatuses)",
        "personajeId": "kaspar",
        "estonio": "Vabandage, kas see tramm number neli sõidab lennujaama?",
        "espanol": "Disculpe, ¿este tranvía número 4 va hacia el aeropuerto?",
        "audioPista": "Sõidab lennujaama = Va al aeropuerto"
      },
      {
        "id": 2,
        "etapa": "En la parada (Peatuses)",
        "personajeId": "liis",
        "estonio": "Jah, sõidab otse lennujaama terminali ette. Te ei pea ümber istuma.",
        "espanol": "Sí, va directo frente a la terminal del aeropuerto. No tiene que hacer trasbordo.",
        "audioPista": "Ümber istuma = hacer trasbordo"
      },
      {
        "id": 3,
        "etapa": "Dentro del tranvía (Trammis)",
        "personajeId": "kaspar",
        "estonio": "Kuidas ma saan oma rohelist Ühiskaarti valideerida?",
        "espanol": "¿Cómo puedo validar mi tarjeta verde Ühiskaart?",
        "audioPista": "Roheline Ühiskaart = Tarjeta verde de transporte"
      },
      {
        "id": 4,
        "etapa": "Dentro del tranvía (Trammis)",
        "personajeId": "liis",
        "estonio": "Asetage kaart validaatori oranžile ringile, kuni kuulete piiksu ja näete rohelist tuld.",
        "espanol": "Coloque la tarjeta sobre el círculo naranja del validador hasta que escuche el pitido y vea la luz verde.",
        "audioPista": "Validaator = Validador de billetes"
      },
      {
        "id": 5,
        "etapa": "Consultar parada (Peatus)",
        "personajeId": "kaspar",
        "estonio": "Mis on järgmine peatus? Kas Viru keskus või Hobujaama?",
        "espanol": "¿Cuál es la siguiente parada? ¿Viru keskus u Hobujaama?",
        "audioPista": "Järgmine peatus = Siguiente parada"
      },
      {
        "id": 6,
        "etapa": "Consultar parada (Peatus)",
        "personajeId": "liis",
        "estonio": "Järgmine peatus on Hobujaama. See on Tallinna peamine ühistranspordi sõlmpunkt.",
        "espanol": "La siguiente parada es Hobujaama. Es el principal nudo de transporte de Tallin.",
        "audioPista": "Sõlmpunkt = nudo / enlace de transporte"
      },
      {
        "id": 7,
        "etapa": "Al llegar a destino",
        "personajeId": "kaspar",
        "estonio": "Palun vabandust, kas te lähete järgmises peatuses maha?",
        "espanol": "Disculpe, ¿baja usted en la siguiente parada?",
        "audioPista": "Maha minema = bajarse del transporte"
      },
      {
        "id": 8,
        "etapa": "Al llegar a destino",
        "personajeId": "bussijuht",
        "estonio": "Jah, astuge palun tagumise ukse juurde, uksed avanevad automaatselt.",
        "espanol": "Sí, acérquese a la puerta trasera, las puertas se abren automáticamente.",
        "audioPista": "Tagumine uks = puerta trasera"
      }
    ],
    "vocabularioTematico": [
      {
        "estonio": "buss",
        "espanol": "autobús urbano",
        "cat": "Vehículos & Líneas",
        "fonetica": "buss"
      },
      {
        "estonio": "tramm",
        "espanol": "tranvía",
        "cat": "Vehículos & Líneas",
        "fonetica": "tramm"
      },
      {
        "estonio": "trollibuss",
        "espanol": "trolebús eléctrico",
        "cat": "Vehículos & Líneas",
        "fonetica": "tról-li-buss"
      },
      {
        "estonio": "rong",
        "espanol": "tren de pasajeros (Elron)",
        "cat": "Vehículos & Líneas",
        "fonetica": "rong"
      },
      {
        "estonio": "ekspressbuss",
        "espanol": "autobús exprés / directo",
        "cat": "Vehículos & Líneas",
        "fonetica": "eks-préss-buss"
      },
      {
        "estonio": "öóbuss",
        "espanol": "autobús nocturno",
        "cat": "Vehículos & Líneas",
        "fonetica": "ṍõ-buss"
      },
      {
        "estonio": "takso",
        "espanol": "taxi (Bolt)",
        "cat": "Vehículos & Líneas",
        "fonetica": "ták-so"
      },
      {
        "estonio": "tõukeratas",
        "espanol": "patinete eléctrico (Bolt, Tuul)",
        "cat": "Vehículos & Líneas",
        "fonetica": "tṍu-ke-ra-tas"
      },
      {
        "estonio": "jalgratas",
        "espanol": "bicicleta",
        "cat": "Vehículos & Líneas",
        "fonetica": "yálg-ra-tas"
      },
      {
        "estonio": "praam",
        "espanol": "ferri a Helsinki o islas",
        "cat": "Vehículos & Líneas",
        "fonetica": "praam"
      },
      {
        "estonio": "liin",
        "espanol": "línea de transporte / ruta",
        "cat": "Vehículos & Líneas",
        "fonetica": "liin"
      },
      {
        "estonio": "peatus",
        "espanol": "parada de autobús o tranvía",
        "cat": "Paradas & Estaciones",
        "fonetica": "pé-a-tus"
      },
      {
        "estonio": "järgmine peatus",
        "espanol": "siguiente parada",
        "cat": "Paradas & Estaciones",
        "fonetica": "yärg-mi-ne pé-a-tus"
      },
      {
        "estonio": "lõpp-peatus",
        "espanol": "parada final / terminal",
        "cat": "Paradas & Estaciones",
        "fonetica": "lõpp-pé-a-tus"
      },
      {
        "estonio": "nõudepeatus",
        "espanol": "parada bajo petición",
        "cat": "Paradas & Estaciones",
        "fonetica": "nṍu-de-pe-a-tus"
      },
      {
        "estonio": "bussijaam",
        "espanol": "estación central de autobuses",
        "cat": "Paradas & Estaciones",
        "fonetica": "bús-si-yaam"
      },
      {
        "estonio": "balti jaam",
        "espanol": "estación central de trenes",
        "cat": "Paradas & Estaciones",
        "fonetica": "bál-ti yaam"
      },
      {
        "estonio": "lennujaam",
        "espanol": "aeropuerto de Tallin",
        "cat": "Paradas & Estaciones",
        "fonetica": "lén-nu-yaam"
      },
      {
        "estonio": "reisisadam",
        "espanol": "puerto de pasajeros",
        "cat": "Paradas & Estaciones",
        "fonetica": "réi-si-sa-dam"
      },
      {
        "estonio": "hobujaama",
        "espanol": "intercambiador central de tranvías",
        "cat": "Paradas & Estaciones",
        "fonetica": "hó-bu-yaa-ma"
      },
      {
        "estonio": "viru keskus",
        "espanol": "terminal subterránea en el centro",
        "cat": "Paradas & Estaciones",
        "fonetica": "ví-ru kés-kus"
      },
      {
        "estonio": "ootepaviljon",
        "espanol": "marquesina de espera en la parada",
        "cat": "Paradas & Estaciones",
        "fonetica": "óo-te-pa-vil-yon"
      },
      {
        "estonio": "sõiduplaan",
        "espanol": "horario de llegadas y salidas",
        "cat": "Paradas & Estaciones",
        "fonetica": "sṍi-du-plaan"
      },
      {
        "estonio": "tabloo",
        "espanol": "pantalla digital con tiempos de llegada",
        "cat": "Paradas & Estaciones",
        "fonetica": "tab-lóo"
      },
      {
        "estonio": "perroon",
        "espanol": "andén de tren o autobús",
        "cat": "Paradas & Estaciones",
        "fonetica": "per-róon"
      },
      {
        "estonio": "ühiskaart",
        "espanol": "tarjeta verde de transporte (Ühiskaart)",
        "cat": "Billetes & Tarifas",
        "fonetica": "ǘ-his-kaart"
      },
      {
        "estonio": "roheline kaart",
        "espanol": "tarjeta verde ciudadana",
        "cat": "Billetes & Tarifas",
        "fonetica": "ro-he-lí-ne kaart"
      },
      {
        "estonio": "validaator",
        "espanol": "validador con círculo naranja",
        "cat": "Billetes & Tarifas",
        "fonetica": "va-li-dáa-tor"
      },
      {
        "estonio": "valideerima",
        "espanol": "validar la tarjeta en el sensor",
        "cat": "Billetes & Tarifas",
        "fonetica": "va-li-dée-ri-ma"
      },
      {
        "estonio": "pilet",
        "espanol": "billete / pasaje",
        "cat": "Billetes & Tarifas",
        "fonetica": "pí-let"
      },
      {
        "estonio": "tunnipilet",
        "espanol": "billete horario de 60 minutos",
        "cat": "Billetes & Tarifas",
        "fonetica": "tún-ni-pi-let"
      },
      {
        "estonio": "päevapilet",
        "espanol": "billete de 24 horas",
        "cat": "Billetes & Tarifas",
        "fonetica": "pä́e-va-pi-let"
      },
      {
        "estonio": "kuukaart",
        "espanol": "abono mensual (30 días)",
        "cat": "Billetes & Tarifas",
        "fonetica": "kúu-kaart"
      },
      {
        "estonio": "tasuta sõit",
        "espanol": "viaje gratuito (residentes de Tallin)",
        "cat": "Billetes & Tarifas",
        "fonetica": "tá-su-ta sõit"
      },
      {
        "estonio": "isikustatud kaart",
        "espanol": "tarjeta personalizada vinculada al ID",
        "cat": "Billetes & Tarifas",
        "fonetica": "i-si-kús-ta-tud kaart"
      },
      {
        "estonio": "viipemakse",
        "espanol": "pago contactless con tarjeta bancaria",
        "cat": "Billetes & Tarifas",
        "fonetica": "víi-pe-mak-se"
      },
      {
        "estonio": "QR-pilet",
        "espanol": "billete digital con código QR",
        "cat": "Billetes & Tarifas",
        "fonetica": "qr-pí-let"
      },
      {
        "estonio": "kontroll",
        "espanol": "revisión e inspección de billetes",
        "cat": "Billetes & Tarifas",
        "fonetica": "kon-tróll"
      },
      {
        "estonio": "piletikontrolör",
        "espanol": "revisor de billetes (MUPO)",
        "cat": "Billetes & Tarifas",
        "fonetica": "pi-le-ti-kon-tro-lṍr"
      },
      {
        "estonio": "trahv",
        "espanol": "multa por viajar sin billete (40€)",
        "cat": "Billetes & Tarifas",
        "fonetica": "trahv"
      },
      {
        "estonio": "sooduspilet",
        "espanol": "billete con descuento para estudiantes",
        "cat": "Billetes & Tarifas",
        "fonetica": "sóo-dus-pi-let"
      },
      {
        "estonio": "sõitma",
        "espanol": "viajar / ir en vehículo",
        "cat": "Acciones & Movimiento",
        "fonetica": "sṍit-ma"
      },
      {
        "estonio": "peale minema",
        "espanol": "subir al autobús o tranvía",
        "cat": "Acciones & Movimiento",
        "fonetica": "péa-le mí-ne-ma"
      },
      {
        "estonio": "maha minema",
        "espanol": "bajarse del transporte",
        "cat": "Acciones & Movimiento",
        "fonetica": "má-ha mí-ne-ma"
      },
      {
        "estonio": "ümber istuma",
        "espanol": "hacer transbordo a otra línea",
        "cat": "Acciones & Movimiento",
        "fonetica": "ǘm-ber ís-tu-ma"
      },
      {
        "estonio": "ootama",
        "espanol": "esperar en la parada",
        "cat": "Acciones & Movimiento",
        "fonetica": "óo-ta-ma"
      },
      {
        "estonio": "hilinema",
        "espanol": "retrasarse / llegar tarde",
        "cat": "Acciones & Movimiento",
        "fonetica": "hí-li-ne-ma"
      },
      {
        "estonio": "väljuma",
        "espanol": "partir / salir el transporte",
        "cat": "Acciones & Movimiento",
        "fonetica": "väl-yú-ma"
      },
      {
        "estonio": "saabuma",
        "espanol": "llegar a destino",
        "cat": "Acciones & Movimiento",
        "fonetica": "sáa-bu-ma"
      },
      {
        "estonio": "otse",
        "espanol": "directo / recto sin desvíos",
        "cat": "Acciones & Movimiento",
        "fonetica": "ót-se"
      },
      {
        "estonio": "kesklinn",
        "espanol": "centro de la ciudad",
        "cat": "Acciones & Movimiento",
        "fonetica": "késk-linn"
      },
      {
        "estonio": "vanalinn",
        "espanol": "casco antiguo de Tallin",
        "cat": "Acciones & Movimiento",
        "fonetica": "vá-na-linn"
      },
      {
        "estonio": "suund",
        "espanol": "dirección / sentido de marcha",
        "cat": "Acciones & Movimiento",
        "fonetica": "suund"
      },
      {
        "estonio": "tipptund",
        "espanol": "hora punta de tráfico",
        "cat": "Acciones & Movimiento",
        "fonetica": "típp-tund"
      },
      {
        "estonio": "uksed sulguvad",
        "espanol": "las puertas se están cerrando (aviso)",
        "cat": "Avisos & Interior",
        "fonetica": "úk-sed súl-gu-vad"
      },
      {
        "estonio": "stopp-nupp",
        "espanol": "botón de parada obligatoria",
        "cat": "Avisos & Interior",
        "fonetica": "stopp-nupp"
      },
      {
        "estonio": "istekoht",
        "espanol": "asiento para sentarse",
        "cat": "Avisos & Interior",
        "fonetica": "ís-te-koht"
      },
      {
        "estonio": "vaba koht",
        "espanol": "asiento libre",
        "cat": "Avisos & Interior",
        "fonetica": "vá-ba koht"
      },
      {
        "estonio": "hõivatud",
        "espanol": "asiento ocupado",
        "cat": "Avisos & Interior",
        "fonetica": "hṍi-va-tud"
      },
      {
        "estonio": "käsipuu",
        "espanol": "barra o pasamanos para sujetarse",
        "cat": "Avisos & Interior",
        "fonetica": "kắ-si-puu"
      },
      {
        "estonio": "kas see buss läheb lennujaama?",
        "espanol": "¿este autobús va al aeropuerto?",
        "cat": "Expresiones Clave",
        "fonetica": "kas see buss lä́-heb lén-nu-yaa-ma"
      },
      {
        "estonio": "palun laske mind läbi",
        "espanol": "por favor déjeme pasar",
        "cat": "Expresiones Clave",
        "fonetica": "pá-lun lás-ke mind lä́-bi"
      }
    ]
  },
  {
    "id": "cafeteria",
    "slug": "cafeteria",
    "titulo": "Cafeterías y Restaurantes",
    "titulo_estonio": "Kohvik ja restoran",
    "subtitulo": "Kohvikud de Vanalinn y Kalamaja",
    "descripcion": "Pedir café con leche de avena, platos del día (päevapakkumine), agua y solicitar la cuenta al camarero.",
    "categoria": "Cotidiano",
    "nivel": "A1",
    "bg": "#A3B899",
    "text": "#0F172A",
    "pillBg": "#1E293B",
    "pillText": "#FFFFFF",
    "personajes": [
      {
        "id": "triin",
        "nombre": "Triin",
        "rol": "Barista / Kelner (Camarera)",
        "avatar": "👩🏻‍🦰",
        "colorBadge": "bg-amber-100 text-amber-800 border-amber-300",
        "descripcion": "Atiende en una cafetería nórdica en el casco antiguo de Tallin."
      },
      {
        "id": "kaspar",
        "nombre": "Kaspar",
        "rol": "Klient (Cliente)",
        "avatar": "👨🏻‍💻",
        "colorBadge": "bg-sky-100 text-sky-800 border-sky-300",
        "descripcion": "Pide su desayuno y almuerzo del día."
      }
    ],
    "dialogo": [
      {
        "id": 1,
        "etapa": "Pedir café",
        "personajeId": "kaspar",
        "estonio": "Tere! Palun mulle üks suur must kohv ja üks cappuccino kaerapiimaga.",
        "espanol": "¡Hola! Para mí por favor un café solo grande y un cappuccino con leche de avena.",
        "audioPista": "Kaerapiimaga = Con leche de avena"
      },
      {
        "id": 2,
        "etapa": "Pedir comida",
        "personajeId": "triin",
        "estonio": "Tere! Kas kohapeal joomiseks või kaasa võtmiseks?",
        "espanol": "¡Hola! ¿Para tomar aquí o para llevar?",
        "audioPista": "Kohapeal = aquí, kaasa = para llevar"
      },
      {
        "id": 3,
        "etapa": "Pedir comida",
        "personajeId": "kaspar",
        "estonio": "Kohapeal, palun. Mis on tänane päevapraad?",
        "espanol": "Para tomar aquí, por favor. ¿Cuál es el plato del día de hoy?",
        "audioPista": "Päevapraad = Plato del día"
      },
      {
        "id": 4,
        "etapa": "Pedir comida",
        "personajeId": "triin",
        "estonio": "Täna on meil ahjulõhe köögiviljadega või kreemjas kõrvitsasupp.",
        "espanol": "Hoy tenemos salmón al horno con verduras o crema de calabaza.",
        "audioPista": "Ahjulõhe = Salmón al horno"
      },
      {
        "id": 5,
        "etapa": "Pedir la cuenta",
        "personajeId": "kaspar",
        "estonio": "Võtame mõlemad supi ja palun tooge meile ka arve.",
        "espanol": "Tomamos ambos la crema de calabaza y por favor tráiganos también la cuenta.",
        "audioPista": "Arve = La cuenta"
      },
      {
        "id": 6,
        "etapa": "Pagar",
        "personajeId": "triin",
        "estonio": "Muidugi, kohe toon arve. Kas maksate koos või eraldi?",
        "espanol": "Por supuesto, enseguida traigo la cuenta. ¿Pagan juntos o por separado?",
        "audioPista": "Koos = juntos, eraldi = por separado"
      },
      {
        "id": 7,
        "etapa": "Despedida cordial",
        "personajeId": "kaspar",
        "estonio": "Maksame kaardiga koos. Aitäh, toit oli väga maitsev!",
        "espanol": "Pagamos con tarjeta juntos. ¡Muchas gracias, la comida estuvo deliciosa!",
        "audioPista": "Toit oli maitsev = La comida estuvo rica"
      },
      {
        "id": 8,
        "etapa": "Despedida cordial",
        "personajeId": "triin",
        "estonio": "Suur tänu teile ja olete alati tagasi oodatud!",
        "espanol": "¡Muchas gracias a ustedes y siempre son bienvenidos de vuelta!",
        "audioPista": "Tagasi oodatud = bienvenidos de vuelta"
      }
    ],
    "vocabularioTematico": [
      {
        "estonio": "kohv",
        "espanol": "café",
        "cat": "Café & Bebidas",
        "fonetica": "kohv"
      },
      {
        "estonio": "must kohv",
        "espanol": "café solo / negro",
        "cat": "Café & Bebidas",
        "fonetica": "must kohv"
      },
      {
        "estonio": "kohv piimaga",
        "espanol": "café con leche",
        "cat": "Café & Bebidas",
        "fonetica": "kohv píi-ma-ga"
      },
      {
        "estonio": "cappuccino",
        "espanol": "capuchino",
        "cat": "Café & Bebidas",
        "fonetica": "cap-puc-cí-no"
      },
      {
        "estonio": "caffè latte",
        "espanol": "café con leche suave / latte",
        "cat": "Café & Bebidas",
        "fonetica": "caf-fe lát-te"
      },
      {
        "estonio": "flat white",
        "espanol": "café con microespuma",
        "cat": "Café & Bebidas",
        "fonetica": "flat white"
      },
      {
        "estonio": "espresso",
        "espanol": "café solo concentrado",
        "cat": "Café & Bebidas",
        "fonetica": "es-prés-so"
      },
      {
        "estonio": "kaerapiim",
        "espanol": "leche de avena",
        "cat": "Café & Bebidas",
        "fonetica": "káe-ra-piim"
      },
      {
        "estonio": "mandlipiim",
        "espanol": "leche de almendra",
        "cat": "Café & Bebidas",
        "fonetica": "mánd-li-piim"
      },
      {
        "estonio": "tee",
        "espanol": "té caliente",
        "cat": "Café & Bebidas",
        "fonetica": "tee"
      },
      {
        "estonio": "roheline tee",
        "espanol": "té verde",
        "cat": "Café & Bebidas",
        "fonetica": "ro-he-lí-ne tee"
      },
      {
        "estonio": "piparmünditee",
        "espanol": "té de menta fresca",
        "cat": "Café & Bebidas",
        "fonetica": "pi-par-mǘn-di-tee"
      },
      {
        "estonio": "kakao",
        "espanol": "chocolate a la taza caliente",
        "cat": "Café & Bebidas",
        "fonetica": "ká-ka-o"
      },
      {
        "estonio": "kraanivesi",
        "espanol": "agua del grifo (potable)",
        "cat": "Café & Bebidas",
        "fonetica": "kráa-ni-ve-si"
      },
      {
        "estonio": "lauavesi",
        "espanol": "agua de mesa servida en jarra",
        "cat": "Café & Bebidas",
        "fonetica": "láu-a-ve-si"
      },
      {
        "estonio": "gaseeritud vesi",
        "espanol": "agua con gas",
        "cat": "Café & Bebidas",
        "fonetica": "ga-see-rítud vé-si"
      },
      {
        "estonio": "värskelt pressitud mahl",
        "espanol": "zumo natural recién exprimido",
        "cat": "Café & Bebidas",
        "fonetica": "värs-kelt prés-si-tud mahl"
      },
      {
        "estonio": "apelsinimahl",
        "espanol": "zumo de naranja",
        "cat": "Café & Bebidas",
        "fonetica": "a-pel-síi-ni-mahl"
      },
      {
        "estonio": "õunamahl",
        "espanol": "zumo de manzana",
        "cat": "Café & Bebidas",
        "fonetica": "ṍu-na-mahl"
      },
      {
        "estonio": "astelpajumahl",
        "espanol": "zumo de espino amarillo",
        "cat": "Café & Bebidas",
        "fonetica": "ás-tel-pa-yu-mahl"
      },
      {
        "estonio": "limonaad",
        "espanol": "limonada artesanal",
        "cat": "Café & Bebidas",
        "fonetica": "li-mo-náad"
      },
      {
        "estonio": "menüü",
        "espanol": "carta / menú del restaurante",
        "cat": "Platos & Comida",
        "fonetica": "me-nǘü"
      },
      {
        "estonio": "päevapakkumine",
        "espanol": "menú del día",
        "cat": "Platos & Comida",
        "fonetica": "pä́e-va-pak-ku-mi-ne"
      },
      {
        "estonio": "päevapraad",
        "espanol": "plato fuerte del día",
        "cat": "Platos & Comida",
        "fonetica": "pä́e-va-praad"
      },
      {
        "estonio": "päevasupp",
        "espanol": "sopa del día",
        "cat": "Platos & Comida",
        "fonetica": "pä́e-va-supp"
      },
      {
        "estonio": "eelroog",
        "espanol": "entrante / aperitivo",
        "cat": "Platos & Comida",
        "fonetica": "éel-roog"
      },
      {
        "estonio": "pearoog",
        "espanol": "plato principal",
        "cat": "Platos & Comida",
        "fonetica": "pée-a-roog"
      },
      {
        "estonio": "magustoit",
        "espanol": "postre",
        "cat": "Platos & Comida",
        "fonetica": "má-gus-toit"
      },
      {
        "estonio": "hommikusöök",
        "espanol": "desayuno",
        "cat": "Platos & Comida",
        "fonetica": "hóm-mi-ku-söök"
      },
      {
        "estonio": "lõunasöök",
        "espanol": "almuerzo / comida",
        "cat": "Platos & Comida",
        "fonetica": "lṍu-na-söök"
      },
      {
        "estonio": "õhtusöök",
        "espanol": "cena",
        "cat": "Platos & Comida",
        "fonetica": "ṍh-tu-söök"
      },
      {
        "estonio": "ahjulõhe",
        "espanol": "salmón al horno",
        "cat": "Platos & Comida",
        "fonetica": "áh-yu-lõ-he"
      },
      {
        "estonio": "seljanka",
        "espanol": "sopa estonia de carne agripicante",
        "cat": "Platos & Comida",
        "fonetica": "sel-yán-ka"
      },
      {
        "estonio": "borš",
        "espanol": "sopa de remolacha",
        "cat": "Platos & Comida",
        "fonetica": "bors"
      },
      {
        "estonio": "koorene kalasupp",
        "espanol": "sopa cremosa de pescado y eneldo",
        "cat": "Platos & Comida",
        "fonetica": "kóo-re-ne ká-la-supp"
      },
      {
        "estonio": "kukeseenesupp",
        "espanol": "crema de setas rebozuelos",
        "cat": "Platos & Comida",
        "fonetica": "ku-ke-sée-ne-supp"
      },
      {
        "estonio": "kõrvitsapüreesupp",
        "espanol": "crema de calabaza",
        "cat": "Platos & Comida",
        "fonetica": "kṍr-vit-sa-pü-ree-supp"
      },
      {
        "estonio": "mulgipuder",
        "espanol": "puré rústico de patata y cebada",
        "cat": "Platos & Comida",
        "fonetica": "múl-gi-pu-der"
      },
      {
        "estonio": "kiluvõileib munaga",
        "espanol": "tosta de pan negro con espadín y huevo",
        "cat": "Platos & Comida",
        "fonetica": "kí-lu-vṍi-leib mú-na-ga"
      },
      {
        "estonio": "kohupiimakook",
        "espanol": "tarta de requesón estonio",
        "cat": "Dulces & Postres",
        "fonetica": "kó-hu-pii-ma-kook"
      },
      {
        "estonio": "õunakook",
        "espanol": "tarta de manzana",
        "cat": "Dulces & Postres",
        "fonetica": "ṍu-na-kook"
      },
      {
        "estonio": "kaneelisaiake",
        "espanol": "bollo de canela nórdico",
        "cat": "Dulces & Postres",
        "fonetica": "ka-née-li-sa-ia-ke"
      },
      {
        "estonio": "kringel",
        "espanol": "roscón trenzado festivo estonio",
        "cat": "Dulces & Postres",
        "fonetica": "krín-gel"
      },
      {
        "estonio": "pannkoogid moosiga",
        "espanol": "tortitas / crepes con mermelada",
        "cat": "Dulces & Postres",
        "fonetica": "pánn-koo-gid móo-si-ga"
      },
      {
        "estonio": "jäätis",
        "espanol": "helado",
        "cat": "Dulces & Postres",
        "fonetica": "yää́-tis"
      },
      {
        "estonio": "taimetoit",
        "espanol": "comida vegetariana",
        "cat": "Preferencias & Alergias",
        "fonetica": "tái-me-toit"
      },
      {
        "estonio": "vegan",
        "espanol": "100% vegano",
        "cat": "Preferencias & Alergias",
        "fonetica": "ve-gán"
      },
      {
        "estonio": "gluteenivaba",
        "espanol": "sin gluten",
        "cat": "Preferencias & Alergias",
        "fonetica": "glu-tée-ni-va-ba"
      },
      {
        "estonio": "laktoosivaba",
        "espanol": "sin lactosa",
        "cat": "Preferencias & Alergias",
        "fonetica": "lak-tóo-si-va-ba"
      },
      {
        "estonio": "suhkruvaba",
        "espanol": "sin azúcar añadido",
        "cat": "Preferencias & Alergias",
        "fonetica": "súh-kru-va-ba"
      },
      {
        "estonio": "pähkliallergia",
        "espanol": "alergia a los frutos secos",
        "cat": "Preferencias & Alergias",
        "fonetica": "pähk-li-al-ler-gi-a"
      },
      {
        "estonio": "ettekandja / kelner",
        "espanol": "camarero / camarera",
        "cat": "Servicio & Cuenta",
        "fonetica": "ét-te-kand-ya"
      },
      {
        "estonio": "laud kahele",
        "espanol": "una mesa para dos",
        "cat": "Servicio & Cuenta",
        "fonetica": "laud ká-he-le"
      },
      {
        "estonio": "kas teil on vaba lauda?",
        "espanol": "¿tienen alguna mesa libre?",
        "cat": "Servicio & Cuenta",
        "fonetica": "kas teil on vá-ba láu-da"
      },
      {
        "estonio": "kohapeal söömiseks",
        "espanol": "para comer aquí en el local",
        "cat": "Servicio & Cuenta",
        "fonetica": "kó-ha-peal sö́ö-mi-seks"
      },
      {
        "estonio": "kaasa võtmiseks",
        "espanol": "para llevar (takeaway)",
        "cat": "Servicio & Cuenta",
        "fonetica": "káa-sa vṍt-mi-seks"
      },
      {
        "estonio": "arve",
        "espanol": "la cuenta",
        "cat": "Servicio & Cuenta",
        "fonetica": "ár-ve"
      },
      {
        "estonio": "palun arve",
        "espanol": "la cuenta, por favor",
        "cat": "Servicio & Cuenta",
        "fonetica": "pá-lun ár-ve"
      },
      {
        "estonio": "maksame koos",
        "espanol": "pagamos todo junto",
        "cat": "Servicio & Cuenta",
        "fonetica": "mák-sa-me koos"
      },
      {
        "estonio": "maksame eraldi",
        "espanol": "pagamos por separado",
        "cat": "Servicio & Cuenta",
        "fonetica": "mák-sa-me é-ral-di"
      },
      {
        "estonio": "jootraha / tipp",
        "espanol": "propina para el personal",
        "cat": "Servicio & Cuenta",
        "fonetica": "yóot-ra-ha / tipp"
      },
      {
        "estonio": "head isu!",
        "espanol": "¡buen provecho!",
        "cat": "Servicio & Cuenta",
        "fonetica": "head í-su"
      }
    ]
  },
  {
    "id": "alquiler",
    "slug": "alquiler",
    "titulo": "Alquiler de Vivienda y Piso",
    "titulo_estonio": "Korteri üürimine",
    "subtitulo": "Portales kv.ee, city24.ee y contratos",
    "descripcion": "Vocabulario para gastos de comunidad (kommunaalkulud), fianza y condiciones con los propietarios.",
    "categoria": "Trámites",
    "nivel": "A2",
    "bg": "#C5D3E8",
    "text": "#0F172A",
    "pillBg": "#FFFFFF",
    "pillText": "#1E293B",
    "personajes": [
      {
        "id": "jaan",
        "nombre": "Jaan",
        "rol": "Maakler / Omanik (Agente inmobiliario / Propietario)",
        "avatar": "👨🏼‍💼",
        "colorBadge": "bg-indigo-100 text-indigo-800 border-indigo-300",
        "descripcion": "Gestiona apartamentos en alquiler en Kalamaja y Kesklinn."
      },
      {
        "id": "kaspar",
        "nombre": "Kaspar",
        "rol": "Üürnik (Inquilino potencial)",
        "avatar": "👨🏻‍💻",
        "colorBadge": "bg-emerald-100 text-emerald-800 border-emerald-300",
        "descripcion": "Busca apartamento de dos habitaciones con calefacción central."
      }
    ],
    "dialogo": [
      {
        "id": 1,
        "etapa": "Visita del piso",
        "personajeId": "kaspar",
        "estonio": "Tere päevast! Helistan kv.ee kuulutuse peale seoses korteriga Kesklinnas.",
        "espanol": "¡Buenas tardes! Llamo por el anuncio de kv.ee en relación con el piso en el centro.",
        "audioPista": "Kuulutus = Anuncio"
      },
      {
        "id": 2,
        "etapa": "Visita del piso",
        "personajeId": "jaan",
        "estonio": "Tere! Jah, kahetoaline korter on veel vaba. Millal soovite vaatama tulla?",
        "espanol": "¡Hola! Sí, el piso de dos habitaciones aún está disponible. ¿Cuándo desea venir a verlo?",
        "audioPista": "Kahetoaline korter = Piso de 2 habitaciones"
      },
      {
        "id": 3,
        "etapa": "Condiciones y gastos",
        "personajeId": "kaspar",
        "estonio": "Kui suured on igakuised kommunaalkulud suvel ja talvel?",
        "espanol": "¿A cuánto ascienden los gastos de comunidad mensuales en verano y en invierno?",
        "audioPista": "Kommunaalkulud = Gastos de comunidad/servicios"
      },
      {
        "id": 4,
        "etapa": "Condiciones y gastos",
        "personajeId": "jaan",
        "estonio": "Suvel on umbes 80 eurot ja talvel koos keskküttega umbes 160 eurot.",
        "espanol": "En verano son unos 80 euros y en invierno con calefacción central unos 160 euros.",
        "audioPista": "Keskküte = Calefacción central"
      },
      {
        "id": 5,
        "etapa": "Fianza y contrato",
        "personajeId": "kaspar",
        "estonio": "Kuidas on tagatisrahaga ja kas leping sõlmitakse digitaalselt?",
        "espanol": "¿Cómo es el tema de la fianza y se firma el contrato digitalmente?",
        "audioPista": "Tagatisraha = Fianza de alquiler"
      },
      {
        "id": 6,
        "etapa": "Fianza y contrato",
        "personajeId": "jaan",
        "estonio": "Tagatisraha on ühe kuu üür ja lepingu allkirjastame ID-kaardiga või Smart-ID-ga.",
        "espanol": "La fianza es un mes de alquiler y firmamos el contrato con la tarjeta ID o Smart-ID.",
        "audioPista": "Allkirjastama = Firmar digitalmente"
      }
    ],
    "vocabularioTematico": [
      {
        "estonio": "korter",
        "espanol": "apartamento / piso",
        "cat": "Vivienda & Inmuebles",
        "fonetica": "kór-ter"
      },
      {
        "estonio": "ühetoaline korter",
        "espanol": "estudio / piso de 1 habitación",
        "cat": "Vivienda & Inmuebles",
        "fonetica": "ǘ-he-toa-li-ne"
      },
      {
        "estonio": "kahetoaline korter",
        "espanol": "apartamento de 2 habitaciones",
        "cat": "Vivienda & Inmuebles",
        "fonetica": "ka-he-tóa-li-ne"
      },
      {
        "estonio": "maja",
        "espanol": "casa / edificio",
        "cat": "Vivienda & Inmuebles",
        "fonetica": "má-ya"
      },
      {
        "estonio": "ridaelamu",
        "espanol": "chalet adosado / casa adosada",
        "cat": "Vivienda & Inmuebles",
        "fonetica": "rí-da-e-la-mu"
      },
      {
        "estonio": "uusarendus",
        "espanol": "edificio de obra nueva",
        "cat": "Vivienda & Inmuebles",
        "fonetica": "úus-a-ren-dus"
      },
      {
        "estonio": "puumaja",
        "espanol": "casa histórica de madera (Kalamaja)",
        "cat": "Vivienda & Inmuebles",
        "fonetica": "púu-ma-ya"
      },
      {
        "estonio": "üür",
        "espanol": "precio del alquiler mensual",
        "cat": "Contratos & Pagos",
        "fonetica": "üür"
      },
      {
        "estonio": "üürnik",
        "espanol": "inquilino / arrendatario",
        "cat": "Contratos & Pagos",
        "fonetica": "ǘür-nik"
      },
      {
        "estonio": "omanik",
        "espanol": "propietario / casero",
        "cat": "Contratos & Pagos",
        "fonetica": "ó-ma-nik"
      },
      {
        "estonio": "kinnisvaramaakler",
        "espanol": "agente de la propiedad inmobiliaria",
        "cat": "Contratos & Pagos",
        "fonetica": "kín-nis-va-ra-maak-ler"
      },
      {
        "estonio": "kommunaalkulud",
        "espanol": "gastos de suministros (luz, agua, calefacción)",
        "cat": "Contratos & Pagos",
        "fonetica": "kom-mu-náal-ku-lud"
      },
      {
        "estonio": "tagatisraha",
        "espanol": "fianza / depósito de garantía",
        "cat": "Contratos & Pagos",
        "fonetica": "tá-ga-tis-ra-ha"
      },
      {
        "estonio": "maaklertasu",
        "espanol": "comisión de la agencia inmobiliaria",
        "cat": "Contratos & Pagos",
        "fonetica": "máak-ler-ta-su"
      },
      {
        "estonio": "üürileping",
        "espanol": "contrato de alquiler oficial",
        "cat": "Contratos & Pagos",
        "fonetica": "ǘü-ri-le-ping"
      },
      {
        "estonio": "keskküte",
        "espanol": "calefacción central urbana",
        "cat": "Instalaciones",
        "fonetica": "késk-kü-te"
      },
      {
        "estonio": "põrandaküte",
        "espanol": "suelo radiante",
        "cat": "Instalaciones",
        "fonetica": "pṍ-ran-da-kü-te"
      },
      {
        "estonio": "õhksoojuspump",
        "espanol": "bomba de calor de aire",
        "cat": "Instalaciones",
        "fonetica": "ṍhk-soo-yus-pump"
      },
      {
        "estonio": "ahiküte",
        "espanol": "calefacción con estufa tradicional de leña",
        "cat": "Instalaciones",
        "fonetica": "á-hi-kü-te"
      },
      {
        "estonio": "möbleeritud",
        "espanol": "amueblado",
        "cat": "Equipamiento",
        "fonetica": "möb-lée-ri-tud"
      },
      {
        "estonio": "pesumasin",
        "espanol": "lavadora",
        "cat": "Equipamiento",
        "fonetica": "pé-su-ma-sin"
      },
      {
        "estonio": "nõudepesumasin",
        "espanol": "lavavajillas",
        "cat": "Equipamiento",
        "fonetica": "nṍu-de-pe-su-ma-sin"
      },
      {
        "estonio": "külmkapp",
        "espanol": "frigorífico / nevera",
        "cat": "Equipamiento",
        "fonetica": "külm-kapp"
      },
      {
        "estonio": "pliit ja ahi",
        "espanol": "vitrocerámica y horno",
        "cat": "Equipamiento",
        "fonetica": "pliit ya a-hi"
      },
      {
        "estonio": "rõdu",
        "espanol": "balcón",
        "cat": "Vivienda & Inmuebles",
        "fonetica": "rṍ-du"
      },
      {
        "estonio": "lift",
        "espanol": "ascensor",
        "cat": "Vivienda & Inmuebles",
        "fonetica": "lift"
      },
      {
        "estonio": "parkimiskoht",
        "espanol": "plaza de aparcamiento",
        "cat": "Vivienda & Inmuebles",
        "fonetica": "pár-ki-mis-koht"
      },
      {
        "estonio": "panipaik",
        "espanol": "trastero en el sótano",
        "cat": "Vivienda & Inmuebles",
        "fonetica": "pá-ni-paik"
      },
      {
        "estonio": "korteriühistu (KÜ)",
        "espanol": "comunidad de vecinos / propietarios",
        "cat": "Contratos & Pagos",
        "fonetica": "kór-te-ri-ǘ-his-tu"
      },
      {
        "estonio": "lemmikloomad lubatud",
        "espanol": "mascotas permitidas",
        "cat": "Contratos & Pagos",
        "fonetica": "lém-mik-loo-mad lú-ba-tud"
      }
    ]
  },
  {
    "id": "medico",
    "slug": "medico",
    "titulo": "Médico y Farmacia (Apteek)",
    "titulo_estonio": "Arst ja apteek",
    "subtitulo": "Perearst (médico de cabecera) y recetas digitales",
    "descripcion": "Solicitar cita en el centro de salud, describir síntomas comunes y retirar medicamentos con tu ID-kaart.",
    "categoria": "Salud",
    "nivel": "A2",
    "bg": "#D9E3D8",
    "text": "#14532D",
    "pillBg": "#1E293B",
    "pillText": "#FFFFFF",
    "personajes": [
      {
        "id": "dr_tamm",
        "nombre": "Dr. Tamm",
        "rol": "Perearst (Médico de cabecera)",
        "avatar": "👩🏻‍⚕️",
        "colorBadge": "bg-emerald-100 text-emerald-800 border-emerald-300",
        "descripcion": "Médica de familia en el centro de salud de Tallin."
      },
      {
        "id": "proviisor",
        "nombre": "Tiina",
        "rol": "Proviisor (Farmacéutica)",
        "avatar": "🧑🏼‍⚕️",
        "colorBadge": "bg-teal-100 text-teal-800 border-teal-300",
        "descripcion": "Atiende en la farmacia Südameapteek o Apotheka."
      },
      {
        "id": "kaspar",
        "nombre": "Kaspar",
        "rol": "Patsient (Paciente)",
        "avatar": "👨🏻‍💻",
        "colorBadge": "bg-sky-100 text-sky-800 border-sky-300",
        "descripcion": "Consulta por síntomas de resfriado y recoge su receta."
      }
    ],
    "dialogo": [
      {
        "id": 1,
        "etapa": "En la consulta médica",
        "personajeId": "dr_tamm",
        "estonio": "Tere! Mis teile muret teeb? Mis sümptomid teil on?",
        "espanol": "¡Hola! ¿Qué le preocupa? ¿Qué síntomas tiene?",
        "audioPista": "Sümptomid = Síntomas"
      },
      {
        "id": 2,
        "etapa": "En la consulta médica",
        "personajeId": "kaspar",
        "estonio": "Tere, doktor. Mul valutab kurk, on tugev köha ja kerge palavik.",
        "espanol": "Hola, doctora. Me duele la garganta, tengo tos fuerte y ligera fiebre.",
        "audioPista": "Mul valutab kurk = Me duele la garganta"
      },
      {
        "id": 3,
        "etapa": "En la consulta médica",
        "personajeId": "dr_tamm",
        "estonio": "Kirjutan teile digiretsepti. Retsept on teie ID-kaardil olemas poole tunni pärast.",
        "espanol": "Le emito una receta digital. La receta estará disponible en su tarjeta de identidad en media hora.",
        "audioPista": "Digiretsept = Receta digital médica"
      },
      {
        "id": 4,
        "etapa": "En la farmacia",
        "personajeId": "kaspar",
        "estonio": "Tere! Soovin välja osta oma digiretsepti ravimit. Siin on minu ID-kaart.",
        "espanol": "¡Hola! Deseo retirar el medicamento de mi receta digital. Aquí tiene mi tarjeta de identidad.",
        "audioPista": "Digiretsepti ravim = Medicamento recetado"
      },
      {
        "id": 5,
        "etapa": "En la farmacia",
        "personajeId": "proviisor",
        "estonio": "Aitäh, leidsin retsepti süsteemist. Võtke üks tablett kaks korda päevas pärast sööki.",
        "espanol": "Gracias, encontré la receta en el sistema. Tome una pastilla dos veces al día después de comer.",
        "audioPista": "Pärast sööki = Después de comer"
      }
    ],
    "vocabularioTematico": [
      {
        "estonio": "arst",
        "espanol": "médico / doctor",
        "cat": "Salud & Medicina",
        "fonetica": "arst"
      },
      {
        "estonio": "perearst",
        "espanol": "médico de cabecera / familia",
        "cat": "Salud & Medicina",
        "fonetica": "pé-re-arst"
      },
      {
        "estonio": "perearstikeskus",
        "espanol": "centro de salud de atención primaria",
        "cat": "Salud & Medicina",
        "fonetica": "pé-re-ars-ti-kes-kus"
      },
      {
        "estonio": "pereõde",
        "espanol": "enfermera de familia",
        "cat": "Salud & Medicina",
        "fonetica": "pé-re-õ-de"
      },
      {
        "estonio": "haigla",
        "espanol": "hospital",
        "cat": "Salud & Medicina",
        "fonetica": "hái-gla"
      },
      {
        "estonio": "apteek",
        "espanol": "farmacia",
        "cat": "Salud & Medicina",
        "fonetica": "ap-téek"
      },
      {
        "estonio": "proviisor",
        "espanol": "farmacéutico / boticario",
        "cat": "Salud & Medicina",
        "fonetica": "pro-víi-sor"
      },
      {
        "estonio": "kiirabi",
        "espanol": "ambulancia / urgencias médicas (tel 112)",
        "cat": "Salud & Medicina",
        "fonetica": "kíi-ra-bi"
      },
      {
        "estonio": "erakorralise meditsiini osakond (EMO)",
        "espanol": "servicio de urgencias hospitalarias",
        "cat": "Salud & Medicina",
        "fonetica": "e-m-o"
      },
      {
        "estonio": "digiretsept",
        "espanol": "receta digital en la nube",
        "cat": "Salud & Medicina",
        "fonetica": "di-gi-ret-sépt"
      },
      {
        "estonio": "haigusleht",
        "espanol": "baja laboral médica",
        "cat": "Salud & Medicina",
        "fonetica": "hái-gus-leht"
      },
      {
        "estonio": "tervisekindlustus (Haigekassa / Tervisekassa)",
        "espanol": "seguro médico público de Estonia",
        "cat": "Salud & Medicina",
        "fonetica": "tér-vi-se-kás-sa"
      },
      {
        "estonio": "ravim",
        "espanol": "medicamento / fármaco",
        "cat": "Medicamentos & Remedios",
        "fonetica": "rá-vim"
      },
      {
        "estonio": "tablett",
        "espanol": "pastilla / comprimido",
        "cat": "Medicamentos & Remedios",
        "fonetica": "tab-létt"
      },
      {
        "estonio": "siirup",
        "espanol": "jarabe",
        "cat": "Medicamentos & Remedios",
        "fonetica": "síi-rup"
      },
      {
        "estonio": "salv",
        "espanol": "pomada / ungüento",
        "cat": "Medicamentos & Remedios",
        "fonetica": "salv"
      },
      {
        "estonio": "plaaster",
        "espanol": "tirita / apósito",
        "cat": "Medicamentos & Remedios",
        "fonetica": "pláas-ter"
      },
      {
        "estonio": "side",
        "espanol": "venda de gasa",
        "cat": "Medicamentos & Remedios",
        "fonetica": "sí-de"
      },
      {
        "estonio": "valuvaigisti",
        "espanol": "analgésico / calmante del dolor (ibuprofeen)",
        "cat": "Medicamentos & Remedios",
        "fonetica": "va-lu-vái-gis-ti"
      },
      {
        "estonio": "antibiootikum",
        "espanol": "antibiótico (solo con receta)",
        "cat": "Medicamentos & Remedios",
        "fonetica": "an-ti-bi-óo-ti-kum"
      },
      {
        "estonio": "palavik",
        "espanol": "fiebre",
        "cat": "Síntomas & Cuerpo",
        "fonetica": "pá-la-vik"
      },
      {
        "estonio": "peavalu",
        "espanol": "dolor de cabeza",
        "cat": "Síntomas & Cuerpo",
        "fonetica": "péa-va-lu"
      },
      {
        "estonio": "kurguvalu",
        "espanol": "dolor de garganta",
        "cat": "Síntomas & Cuerpo",
        "fonetica": "kúr-gu-va-lu"
      },
      {
        "estonio": "köha",
        "espanol": "tos",
        "cat": "Síntomas & Cuerpo",
        "fonetica": "kṍ-ha"
      },
      {
        "estonio": "nohu",
        "espanol": "congestión nasal / resfriado",
        "cat": "Síntomas & Cuerpo",
        "fonetica": "nó-hu"
      },
      {
        "estonio": "külmetus",
        "espanol": "resfriado común",
        "cat": "Síntomas & Cuerpo",
        "fonetica": "kǘl-me-tus"
      },
      {
        "estonio": "kõhuvalu",
        "espanol": "dolor de estómago",
        "cat": "Síntomas & Cuerpo",
        "fonetica": "kṍ-hu-va-lu"
      },
      {
        "estonio": "vererõhk",
        "espanol": "tensión arterial",
        "cat": "Síntomas & Cuerpo",
        "fonetica": "vé-re-rõhk"
      }
    ]
  },
  {
    "id": "tramites",
    "slug": "tramites",
    "titulo": "Trámites y e-Estonia",
    "titulo_estonio": "Ametiasutused ja e-Eesti",
    "subtitulo": "Policía PPA, banco y empadronamiento",
    "descripcion": "Registrar tu residencia en el registro poblacional, abrir cuenta bancaria y configurar tu Smart-ID.",
    "categoria": "Trámites",
    "nivel": "B1",
    "bg": "#E07A5F",
    "text": "#FFFFFF",
    "pillBg": "#FFFFFF",
    "pillText": "#7C2D12",
    "personajes": [
      {
        "id": "ametnik",
        "nombre": "Kadri",
        "rol": "Ametnik (Funcionaria del Registro Civil / PPA)",
        "avatar": "👩🏻‍💼",
        "colorBadge": "bg-rose-100 text-rose-800 border-rose-300",
        "descripcion": "Especialista en empadronamiento y expedición de documentos ID."
      },
      {
        "id": "kaspar",
        "nombre": "Kaspar",
        "rol": "Taotleja (Solicitante)",
        "avatar": "👨🏻‍💻",
        "colorBadge": "bg-sky-100 text-sky-800 border-sky-300",
        "descripcion": "Realiza el trámite de registro de residencia en Tallin."
      }
    ],
    "dialogo": [
      {
        "id": 1,
        "etapa": "En ventanilla de atención",
        "personajeId": "ametnik",
        "estonio": "Tere! Kuidas ma saan teid aidata?",
        "espanol": "¡Hola! ¿En qué puedo ayudarle?",
        "audioPista": "Kuidas ma saan teid aidata = ¿En qué puedo ayudarle?"
      },
      {
        "id": 2,
        "etapa": "En ventanilla de atención",
        "personajeId": "kaspar",
        "estonio": "Tere! Soovin registreerida oma elukoha rahvastikuregistris.",
        "espanol": "¡Hola! Deseo registrar mi lugar de residencia en el registro de población.",
        "audioPista": "Rahvastikuregister = Registro de población"
      },
      {
        "id": 3,
        "etapa": "Documentación requerida",
        "personajeId": "ametnik",
        "estonio": "Väga hea. Kas teil on kaasas kehtiv pass või ID-kaart ja üürileping?",
        "espanol": "Muy bien. ¿Tiene consigo pasaporte o documento de identidad vigente y el contrato de arrendamiento?",
        "audioPista": "Üürileping = Contrato de arrendamiento"
      },
      {
        "id": 4,
        "etapa": "Documentación requerida",
        "personajeId": "kaspar",
        "estonio": "Jah, mul on kaasas digitaalselt allkirjastatud leping ja pass.",
        "espanol": "Sí, tengo conmigo el contrato firmado digitalmente y el pasaporte.",
        "audioPista": "Digitaalselt allkirjastatud = Firmado digitalmente"
      },
      {
        "id": 5,
        "etapa": "Confirmación y firma",
        "personajeId": "ametnik",
        "estonio": "Kõik dokumendid on korras. Palun kinnitage oma allkiri siin tahvlil.",
        "espanol": "Todos los documentos están en regla. Por favor confirme su firma aquí en la pantalla.",
        "audioPista": "Kõik on korras = Todo está en regla"
      }
    ],
    "vocabularioTematico": [
      {
        "estonio": "rahvastikuregister",
        "espanol": "registro central de población de Estonia",
        "cat": "Identidad & e-Estonia",
        "fonetica": "rah-vas-ti-ku-re-gis-ter"
      },
      {
        "estonio": "elukoht",
        "espanol": "lugar de residencia / domicilio oficial",
        "cat": "Identidad & e-Estonia",
        "fonetica": "é-lu-koht"
      },
      {
        "estonio": "elukoha registreerimine",
        "espanol": "empadronamiento oficial",
        "cat": "Identidad & e-Estonia",
        "fonetica": "é-lu-ko-ha re-gis-trée-ri-mi-ne"
      },
      {
        "estonio": "ID-kaart",
        "espanol": "documento nacional de identidad con chip",
        "cat": "Identidad & e-Estonia",
        "fonetica": "id-kaart"
      },
      {
        "estonio": "isikukood",
        "espanol": "código nacional de identidad (11 dígitos)",
        "cat": "Identidad & e-Estonia",
        "fonetica": "í-si-ku-kood"
      },
      {
        "estonio": "digiallkiri",
        "espanol": "firma digital con validez europea",
        "cat": "Identidad & e-Estonia",
        "fonetica": "di-gi-all-ki-ri"
      },
      {
        "estonio": "Smart-ID",
        "espanol": "aplicación de autenticación bancaria y estatal",
        "cat": "Identidad & e-Estonia",
        "fonetica": "smart-id"
      },
      {
        "estonio": "Mobiil-ID",
        "espanol": "identidad digital móvil ligada a la tarjeta SIM",
        "cat": "Identidad & e-Estonia",
        "fonetica": "mo-biil-id"
      },
      {
        "estonio": "politsei- ja piirivalveamet (PPA)",
        "espanol": "Policía y Guardia de Fronteras (trámites de extranjería)",
        "cat": "Instituciones & Trámites",
        "fonetica": "p-p-a"
      },
      {
        "estonio": "elamisluba",
        "espanol": "permiso de residencia legal (TRP)",
        "cat": "Instituciones & Trámites",
        "fonetica": "é-la-mis-lu-ba"
      },
      {
        "estonio": "kodakondsus",
        "espanol": "nacionalidad / ciudadanía estonia",
        "cat": "Instituciones & Trámites",
        "fonetica": "kó-da-kond-sus"
      },
      {
        "estonio": "maksu- ja tolliamet (EMTA)",
        "espanol": "Agencia Tributaria y de Aduanas",
        "cat": "Instituciones & Trámites",
        "fonetica": "e-m-t-a"
      },
      {
        "estonio": "tuludeklaratsioon",
        "espanol": "declaración de la renta anual por internet",
        "cat": "Instituciones & Trámites",
        "fonetica": "tu-lu-dek-la-rat-si-óon"
      },
      {
        "estonio": "ametnik",
        "espanol": "funcionario / empleado público",
        "cat": "Instituciones & Trámites",
        "fonetica": "á-met-nik"
      },
      {
        "estonio": "taotlus",
        "espanol": "solicitud formal oficial",
        "cat": "Instituciones & Trámites",
        "fonetica": "táo-tlus"
      }
    ]
  }
];
