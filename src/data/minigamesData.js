// Central Data Source for KeeleLeek Thematic Learning Games (Estilo Drops: Dibujos de Objetos, Palabras, Sílabas, Frases y 6 Tiempos)
// Editable 100% desde el Panel Admin (/admin/minijuegos) y sincronizado en tiempo real con /practica

export const initialMinigamesData = [
  {
    id: 'varvid-ja-toonid',
    categoria: 'colores',
    nombre: 'Värvid ja Toonid',
    subtitulo: 'Colores y Matices del Norte',
    descripcion: 'Aprende los colores esenciales de Estonia, adjetivos visuales y cómo describir objetos en presente, pasado, perfecto, futuro, condicional e imperativo.',
    tiempo: '5 min',
    xp: '+100 XP',
    nivel: 'A1 - A2',
    badgeColor: '#0072CE',
    imagen: '',
    placeholderTag: 'Ilustraciones: Paleta de Colores Estonios',
    activo: true,
    items: [
      {
        id: 'col-1',
        palabra_et: 'Sinine',
        palabra_es: 'Azul',
        silabas: 'Si-ni-ne',
        pronunciacion: 'sí-ni-ne',
        categoriaItem: 'Color Primario',
        icono: 'color_blue',
        imagenPalabra: '',
        colorMuestra: '#0072CE',
        frase_et: 'Eesti lipu esimene värv on sinine',
        frase_es: 'El primer color de la bandera de Estonia es azul',
        tiempos: {
          presente: { et: 'Taevas on täna selge ja sinine.', es: 'El cielo está hoy despejado y azul.' },
          pasado: { et: 'Eile oli meri tumesinine.', es: 'Ayer el mar estaba azul oscuro.' },
          perfecto: { et: 'Maja on alati olnud sinine.', es: 'La casa siempre ha sido azul.' },
          futuro: { et: 'Homme värvin ma seina siniseks.', es: 'Mañana pintaré la pared de azul.' },
          condicional: { et: 'Ma valiksin sinise auto.', es: 'Yo elegiría el coche azul.' },
          imperativo: { et: 'Võta see sinine pliiats!', es: '¡Toma ese lápiz azul!' }
        },
        nota: 'Cuando algo cambia o se transforma a un color (ej. pintar de azul), se usa el caso Translativo (-ks): siniseks.'
      },
      {
        id: 'col-2',
        palabra_et: 'Must',
        palabra_es: 'Negro',
        silabas: 'Mu-st',
        pronunciacion: 'must',
        categoriaItem: 'Color Nacional',
        icono: 'color_black',
        imagenPalabra: '',
        colorMuestra: '#1E293B',
        frase_et: 'Must leib ja kuum kohv',
        frase_es: 'Pan negro de centeno y café caliente',
        tiempos: {
          presente: { et: 'Ma joon hommikul musta kohvi.', es: 'Yo bebo café negro por la mañana.' },
          pasado: { et: 'Ta kandis peol musta mantlit.', es: 'Él/ella llevaba un abrigo negro en la fiesta.' },
          perfecto: { et: 'Me oleme ostnud värsket musta leiba.', es: 'Hemos comprado pan negro fresco.' },
          futuro: { et: 'Õhtul läheb väljas täiesti mustaks.', es: 'Por la noche afuera se pondrá totalmente oscuro.' },
          condicional: { et: 'Kas sa sooviksid musta teed?', es: '¿Te gustaría té negro?' },
          imperativo: { et: 'Proovi kindlasti Eesti musta leiba!', es: '¡Prueba sin falta el pan negro de Estonia!' }
        },
        nota: '"Must" significa tanto el color negro como "sucio" según el contexto (ej. mustad käed = manos sucias).'
      },
      {
        id: 'col-3',
        palabra_et: 'Valge',
        palabra_es: 'Blanco',
        silabas: 'Val-ge',
        pronunciacion: 'vál-gue',
        categoriaItem: 'Color Nacional',
        icono: 'color_white',
        imagenPalabra: '',
        colorMuestra: '#F8FAFC',
        frase_et: 'Valge lumi katab metsa',
        frase_es: 'La nieve blanca cubre el bosque',
        tiempos: {
          presente: { et: 'Talvel on kogu maa valge.', es: 'En invierno toda la tierra está blanca.' },
          pasado: { et: 'Suvel olid ööd peaaegu valged.', es: 'En verano las noches eran casi blancas.' },
          perfecto: { et: 'Lumi on muutnud tänava valgeks.', es: 'La nieve ha vuelto blanca la calle.' },
          futuro: { et: 'Varsti tuleb jälle valge talv.', es: 'Pronto vendrá de nuevo el blanco invierno.' },
          condicional: { et: 'See valge särk sobiks sulle hästi.', es: 'Esta camisa blanca te quedaría muy bien.' },
          imperativo: { et: 'Kirjuta valgele paberile!', es: '¡Escribe sobre el papel blanco!' }
        },
        nota: '"Valged ööd" (noches blancas) se refiere a las noches luminosas de junio en Estonia.'
      },
      {
        id: 'col-4',
        palabra_et: 'Roheline',
        palabra_es: 'Verde',
        silabas: 'Ro-he-li-ne',
        pronunciacion: 'ró-he-li-ne',
        categoriaItem: 'Naturaleza',
        icono: 'color_green',
        imagenPalabra: '',
        colorMuestra: '#10B981',
        frase_et: 'Roheline mets ja vaikne raba',
        frase_es: 'Bosque verde y turbera silenciosa',
        tiempos: {
          presente: { et: 'Kevadel on puud ilusad ja rohelised.', es: 'En primavera los árboles están hermosos y verdes.' },
          pasado: { et: 'Valgusfoor oli juba roheline.', es: 'El semáforo ya estaba en verde.' },
          perfecto: { et: 'Tallinn on olnud Euroopa roheline pealinn.', es: 'Tallin ha sido la Capital Verde Europea.' },
          futuro: { et: 'Mais läheb kogu loodus roheliseks.', es: 'En mayo toda la naturaleza se pondrá verde.' },
          condicional: { et: 'Me jalutaksime rohelises pargis.', es: 'Caminaríamos en el parque verde.' },
          imperativo: { et: 'Oota, kuni tuli läheb roheliseks!', es: '¡Espera hasta que la luz pase a verde!' }
        },
        nota: 'La raíz viene de "rohi" (hierba). Muchos adjetivos de color terminan en "-line".'
      },
      {
        id: 'col-5',
        palabra_et: 'Punane',
        palabra_es: 'Rojo',
        silabas: 'Pu-na-ne',
        pronunciacion: 'pú-na-ne',
        categoriaItem: 'Color Cálido',
        icono: 'color_red',
        imagenPalabra: '',
        colorMuestra: '#EF4444',
        frase_et: 'Vanalinna punased katused',
        frase_es: 'Los tejados rojos del casco antiguo',
        tiempos: {
          presente: { et: 'See küps maasikas on punane.', es: 'Esta fresa madura es roja.' },
          pasado: { et: 'Päikeseloojang oli eile tulipunane.', es: 'El atardecer fue ayer rojo fuego.' },
          perfecto: { et: 'Ta on ostnud punase jalgratta.', es: 'Él/ella ha comprado una bicicleta roja.' },
          futuro: { et: 'Sügisel muutuvad lehed punaseks.', es: 'En otoño las hojas se volverán rojas.' },
          condicional: { et: 'Ma jooksin klaasi punast veini.', es: 'Tomaría una copa de vino tinto.' },
          imperativo: { et: 'Ära mine üle tee punase tulega!', es: '¡No cruces la calle con luz roja!' }
        },
        nota: 'Genitivo: punase | Partitivo: punast. En plural nominativo es "punased".'
      },
      {
        id: 'col-6',
        palabra_et: 'Kollane',
        palabra_es: 'Amarillo',
        silabas: 'Kol-la-ne',
        pronunciacion: 'kól-la-ne',
        categoriaItem: 'Color Cálido',
        icono: 'color_yellow',
        imagenPalabra: '',
        colorMuestra: '#F59E0B',
        frase_et: 'Kollane päike paistab',
        frase_es: 'El sol amarillo brilla',
        tiempos: {
          presente: { et: 'Päike on soe ja kollane.', es: 'El sol es cálido y amarillo.' },
          pasado: { et: 'Kõik sügislehed olid kuldkollased.', es: 'Todas las hojas de otoño eran amarillo dorado.' },
          perfecto: { et: 'Lilled on aias kollaseks läinud.', es: 'Las flores se han puesto amarillas en el jardín.' },
          futuro: { et: 'Me tellime kollase takso.', es: 'Pediremos un taxi amarillo.' },
          condicional: { et: 'Kollane jope paistaks pimedas välja.', es: 'Una chaqueta amarilla destacaría en la oscuridad.' },
          imperativo: { et: 'Vaata seda kollast liblikat!', es: '¡Mira esa mariposa amarilla!' }
        },
        nota: 'Lleva doble L ("ll"), por lo que se pronuncia sosteniendo suavemente la L.'
      }
    ]
  },
  {
    id: 'numbrid-ja-aeg',
    categoria: 'numeros',
    nombre: 'Numbrid ja Loendamine',
    subtitulo: 'Números, Cantidades y Precios',
    descripcion: 'Domina los números en secuencia, precios, horas y cómo usar cantidades en todos los tiempos verbales.',
    tiempo: '5 min',
    xp: '+100 XP',
    nivel: 'A1 - A2',
    badgeColor: '#10B981',
    imagen: '',
    placeholderTag: 'Ilustraciones: Números y Cifras',
    activo: true,
    items: [
      {
        id: 'num-1',
        palabra_et: 'Üks',
        palabra_es: 'Uno (1)',
        silabas: 'Ü-ks',
        pronunciacion: 'üks',
        categoriaItem: 'Número Base',
        icono: 'num_1',
        imagenPalabra: '',
        frase_et: 'Üks pilet Tallinna, palun',
        frase_es: 'Un billete a Tallin, por favor',
        tiempos: {
          presente: { et: 'Mul on ainult üks küsimus.', es: 'Tengo solamente una pregunta.' },
          pasado: { et: 'Seal oli vaid üks vaba laud.', es: 'Allí había solo una mesa libre.' },
          perfecto: { et: 'Ma olen oodanud ühe tunni.', es: 'He esperado una hora.' },
          futuro: { et: 'Me võtame ühe suure pitsa.', es: 'Tomaremos una pizza grande.' },
          condicional: { et: 'Ma paluksin ühe tassi kohvi.', es: 'Pediría una taza de café.' },
          imperativo: { et: 'Vali üks kaart laualt!', es: '¡Elige una carta de la mesa!' }
        },
        nota: 'Üks es el único número que va seguido de sustantivo en Nominativo (o Genitivo en objeto total: ühe).'
      },
      {
        id: 'num-2',
        palabra_et: 'Kaks',
        palabra_es: 'Dos (2)',
        silabas: 'Ka-ks',
        pronunciacion: 'kaks',
        categoriaItem: 'Número Base',
        icono: 'num_2',
        imagenPalabra: '',
        frase_et: 'Kaks head sõpra',
        frase_es: 'Dos buenos amigos',
        tiempos: {
          presente: { et: 'Laual on kaks raamatut.', es: 'Sobre la mesa hay dos libros.' },
          pasado: { et: 'Me elasime Tartus kaks aastat.', es: 'Vivimos en Tartu dos años.' },
          perfecto: { et: 'Nad on käinud Eestis kaks korda.', es: 'Ellos han estado en Estonia dos veces.' },
          futuro: { et: 'Rong väljub kahe minuti pärast.', es: 'El tren sale dentro de dos minutos.' },
          condicional: { et: 'Ma ostaksin kaks piletit kontserdile.', es: 'Compraría dos entradas para el concierto.' },
          imperativo: { et: 'Oota mind kaks minutit!', es: '¡Espérame dos minutos!' }
        },
        nota: 'Regla de oro del estonio: Del número 2 en adelante (kaks, kolm...), el sustantivo va siempre en Partitivo Singular (kaks raamatut).'
      },
      {
        id: 'num-3',
        palabra_et: 'Kolm',
        palabra_es: 'Tres (3)',
        silabas: 'Ko-lm',
        pronunciacion: 'kolm',
        categoriaItem: 'Número Base',
        icono: 'num_3',
        imagenPalabra: '',
        frase_et: 'Kell on täpselt kolm',
        frase_es: 'Son exactamente las tres',
        tiempos: {
          presente: { et: 'Ma räägin kolme võõrkeelt.', es: 'Hablo tres idiomas extranjeros.' },
          pasado: { et: 'Koosolek kestis kolm tundi.', es: 'La reunión duró tres horas.' },
          perfecto: { et: 'Ta on kirjutanud kolm artiklit.', es: 'Él/ella ha escrito tres artículos.' },
          futuro: { et: 'Me kohtume kell kolm päeval.', es: 'Nos veremos a las tres de la tarde.' },
          condicional: { et: 'Me vajaksime kolme lisatooli.', es: 'Necesitaríamos tres sillas adicionales.' },
          imperativo: { et: 'Loe rahulikult kolmeni!', es: '¡Cuenta tranquilamente hasta tres!' }
        },
        nota: 'El genitivo de "kolm" es "kolme" (ej. kolme minuti pärast = en tres minutos).'
      },
      {
        id: 'num-4',
        palabra_et: 'Kümme',
        palabra_es: 'Diez (10)',
        silabas: 'Küm-me',
        pronunciacion: 'küm-me',
        categoriaItem: 'Decena',
        icono: 'num_10',
        imagenPalabra: '',
        frase_et: 'See maksab kümme eurot',
        frase_es: 'Esto cuesta diez euros',
        tiempos: {
          presente: { et: 'Lõunapaus kestab kümme minutit.', es: 'La pausa del almuerzo dura diez minutos.' },
          pasado: { et: 'Väljas oli kümme kraadi külma.', es: 'Afuera había diez grados bajo cero.' },
          perfecto: { et: 'Oleme õppinud kümme uut sõna.', es: 'Hemos aprendido diez palabras nuevas.' },
          futuro: { et: 'Buss saabub kümne minuti jooksul.', es: 'El autobús llegará en el transcurso de diez minutos.' },
          condicional: { et: 'Kümme eurot oleks õiglane hind.', es: 'Diez euros sería un precio justo.' },
          imperativo: { et: 'Tee kümme sügavat hingetõmmet!', es: '¡Haz diez respiraciones profundas!' }
        },
        nota: 'A partir de kümme se forman las decenas añadiendo "-kümmend": kakskümmend (20), kolmkümmend (30).'
      },
      {
        id: 'num-5',
        palabra_et: 'Sada',
        palabra_es: 'Cien (100)',
        silabas: 'Sa-da',
        pronunciacion: 'sá-da',
        categoriaItem: 'Centena',
        icono: 'num_100',
        imagenPalabra: '',
        frase_et: 'Sada protsenti kindel',
        frase_es: 'Cien por ciento seguro',
        tiempos: {
          presente: { et: 'Ma olen selles sada protsenti kindel.', es: 'Estoy cien por ciento seguro de ello.' },
          pasado: { et: 'Saalis istus sada inimest.', es: 'En la sala se sentaron cien personas.' },
          perfecto: { et: 'See puu on kasvanud sada aastat.', es: 'Este árbol ha crecido durante cien años.' },
          futuro: { et: 'Maja ehitamine maksab sada tuhat eurot.', es: 'Construir la casa costará cien mil euros.' },
          condicional: { et: 'Ma annaksin selle eest sada punkti.', es: 'Yo daría cien puntos por esto.' },
          imperativo: { et: 'Sõida sada meetrit otse edasi!', es: '¡Conduce cien metros recto hacia adelante!' }
        },
        nota: 'Genitivo de sada es "saja" (ej. saja aasta pärast = dentro de cien años).'
      }
    ]
  },
  {
    id: 'perekond-ja-suhted',
    categoria: 'familia',
    nombre: 'Perekond ja Sugulased',
    subtitulo: 'Familia, Parientes y Vínculos',
    descripcion: 'Domina los nombres de los miembros de la familia y practica cómo hablar de tu vida familiar en todos los tiempos.',
    tiempo: '5 min',
    xp: '+110 XP',
    nivel: 'A1 - B1',
    badgeColor: '#F59E0B',
    imagen: '',
    placeholderTag: 'Ilustraciones: Familia y Parientes',
    activo: true,
    items: [
      {
        id: 'fam-1',
        palabra_et: 'Ema',
        palabra_es: 'Madre / Mamá',
        silabas: 'E-ma',
        pronunciacion: 'é-ma',
        categoriaItem: 'Núcleo Familiar',
        icono: 'fam_mother',
        imagenPalabra: '',
        frase_et: 'Minu ema elab Pärnus',
        frase_es: 'Mi madre vive en Pärnu',
        tiempos: {
          presente: { et: 'Minu ema töötab arstina.', es: 'Mi madre trabaja como médica.' },
          pasado: { et: 'Ema küpsetas pühapäeval õunakooki.', es: 'Mamá horneó pastel de manzana el domingo.' },
          perfecto: { et: 'Ema on mind alati toetanud.', es: 'Mi madre siempre me ha apoyado.' },
          futuro: { et: 'Homme helistan ma oma emale.', es: 'Mañana llamaré a mi madre.' },
          condicional: { et: 'Ema rõõmustaks selle kingituse üle.', es: 'Mamá se alegraría por este regalo.' },
          imperativo: { et: 'Tervita oma ema minu poolt!', es: '¡Saluda a tu madre de mi parte!' }
        },
        nota: 'De "ema" nace la palabra "emakeel" (lengua materna).'
      },
      {
        id: 'fam-2',
        palabra_et: 'Isa',
        palabra_es: 'Padre / Papá',
        silabas: 'I-sa',
        pronunciacion: 'í-sa',
        categoriaItem: 'Núcleo Familiar',
        icono: 'fam_father',
        imagenPalabra: '',
        frase_et: 'Isa ehitab suvilat',
        frase_es: 'Papá construye una cabaña de verano',
        tiempos: {
          presente: { et: 'Minu isa loeb hommikul ajalehte.', es: 'Mi padre lee el periódico por la mañana.' },
          pasado: { et: 'Isa õpetas mind ujuma.', es: 'Mi padre me enseñó a nadar.' },
          perfecto: { et: 'Isa on parandanud vana jalgratta.', es: 'Papá ha reparado la bicicleta vieja.' },
          futuro: { et: 'Nädalavahetusel lähen isaga kalale.', es: 'El fin de semana iré a pescar con papá.' },
          condicional: { et: 'Isa teaks, kuidas seda parandada.', es: 'Papá sabría cómo arreglar esto.' },
          imperativo: { et: 'Küsi isa käest nõu!', es: '¡Pídele consejo a papá!' }
        },
        nota: 'De "isa" proviene "isamaa" (patria / tierra de los padres).'
      },
      {
        id: 'fam-3',
        palabra_et: 'Vend',
        palabra_es: 'Hermano',
        silabas: 'Ve-nd',
        pronunciacion: 'vend',
        categoriaItem: 'Hermanos',
        icono: 'fam_brother',
        imagenPalabra: '',
        frase_et: 'Minu vanem vend',
        frase_es: 'Mi hermano mayor',
        tiempos: {
          presente: { et: 'Mu vend õpib Tartu Ülikoolis.', es: 'Mi hermano estudia en la Universidad de Tartu.' },
          pasado: { et: 'Vend mängis eile jalgpalli.', es: 'Mi hermano jugó al fútbol ayer.' },
          perfecto: { et: 'Mu vend on kolinud uude korterisse.', es: 'Mi hermano se ha mudado a un apartamento nuevo.' },
          futuro: { et: 'Suvel reisime koos vennaga Soome.', es: 'En verano viajaremos juntos con mi hermano a Finlandia.' },
          condicional: { et: 'Vend aitaks sind kolimisega.', es: 'Mi hermano te ayudaría con la mudanza.' },
          imperativo: { et: 'Kutsu oma vend ka peole!', es: '¡Invita a tu hermano también a la fiesta!' }
        },
        nota: 'Gradación consonántica: Nominativo "vend" -> Genitivo "venna" (nd cambia a nn).'
      },
      {
        id: 'fam-4',
        palabra_et: 'Õde',
        palabra_es: 'Hermana',
        silabas: 'Õ-de',
        pronunciacion: 'õ-de',
        categoriaItem: 'Hermanos',
        icono: 'fam_sister',
        imagenPalabra: '',
        frase_et: 'Minu noorem õde',
        frase_es: 'Mi hermana menor',
        tiempos: {
          presente: { et: 'Minu õde maalib väga hästi.', es: 'Mi hermana pinta muy bien.' },
          pasado: { et: 'Õde elas varem välismaal.', es: 'Mi hermana vivía antes en el extranjero.' },
          perfecto: { et: 'Õde on mulle saatnud postkaardi.', es: 'Mi hermana me ha enviado una postal.' },
          futuro: { et: 'Õhtul lähen õele külla.', es: 'Por la tarde iré a visitar a mi hermana.' },
          condicional: { et: 'Mu õde soovitaks seda raamatut.', es: 'Mi hermana recomendaría este libro.' },
          imperativo: { et: 'Räägi sellest oma õele!', es: '¡Cuéntale esto a tu hermana!' }
        },
        nota: 'Atención a la gradación: Nominativo "õde" -> Genitivo "õe" (la d desaparece en grado débil: õele = a la hermana).'
      },
      {
        id: 'fam-5',
        palabra_et: 'Vanaema',
        palabra_es: 'Abuela',
        silabas: 'Va-na-e-ma',
        pronunciacion: 'vá-na-é-ma',
        categoriaItem: 'Abuelos',
        icono: 'fam_grandma',
        imagenPalabra: '',
        frase_et: 'Suvi vanaema juures maal',
        frase_es: 'Verano en el campo en casa de la abuela',
        tiempos: {
          presente: { et: 'Vanaema elab rahulikult maal.', es: 'La abuela vive tranquilamente en el campo.' },
          pasado: { et: 'Lapsena veetsin suved vanaema juures.', es: 'De niño pasaba los veranos en casa de la abuela.' },
          perfecto: { et: 'Vanaema on küpsetanud maitsva koogi.', es: 'La abuela ha horneado un pastel delicioso.' },
          futuro: { et: 'Pühapäeval sõidame vanaemale külla.', es: 'El domingo iremos en coche a visitar a la abuela.' },
          condicional: { et: 'Vanaema pakuks meile kohe pannkooke.', es: 'La abuela nos ofrecería enseguida panqueques.' },
          imperativo: { et: 'Kallista oma vanaema kõvasti!', es: '¡Abraza fuerte a tu abuela!' }
        },
        nota: 'Literalmente formado por "vana" (viejo/sabio) + "ema" (madre).'
      }
    ]
  },
  {
    id: 'kook-ja-esemed',
    categoria: 'cocina',
    nombre: 'Köök ja Kodu Esemed',
    subtitulo: 'Objetos de la Cocina y el Hogar',
    descripcion: 'Aprende el nombre de los utensilios, vajilla y electrodomésticos cotidianos con oraciones completas en todos los tiempos.',
    tiempo: '5 min',
    xp: '+115 XP',
    nivel: 'A1 - B1',
    badgeColor: '#8B5CF6',
    imagen: '',
    placeholderTag: 'Ilustraciones: Objetos de la Cocina',
    activo: true,
    items: [
      {
        id: 'kok-1',
        palabra_et: 'Külmkapp',
        palabra_es: 'Refrigerador / Nevera',
        silabas: 'Külm-kapp',
        pronunciacion: 'külm-kapp',
        categoriaItem: 'Electrodoméstico',
        icono: 'kitchen_fridge',
        imagenPalabra: '',
        frase_et: 'Piim on külmkapis',
        frase_es: 'La leche está en el refrigerador',
        tiempos: {
          presente: { et: 'Värske toit on alati külmkapis.', es: 'La comida fresca está siempre en la nevera.' },
          pasado: { et: 'Külmkapp oli eile täiesti tühi.', es: 'La nevera estaba ayer completamente vacía.' },
          perfecto: { et: 'Ma olen pannud koogi külmkappi.', es: 'He puesto el pastel dentro de la nevera.' },
          futuro: { et: 'Me ostame uue energiasäästliku külmkapi.', es: 'Compraremos una nevera nueva de bajo consumo.' },
          condicional: { et: 'Kas sa vaataksid korraks külmkappi?', es: '¿Mirarías un momento en la nevera?' },
          imperativo: { et: 'Pane või kohe külmkappi tagasi!', es: '¡Pon la mantequilla enseguida de vuelta en la nevera!' }
        },
        nota: 'Compuesto por "külm" (frío) + "kapp" (armario). En inesivo (dentro): külmkapis; en ilativo (hacia dentro): külmkappi.'
      },
      {
        id: 'kok-2',
        palabra_et: 'Taldrik',
        palabra_es: 'Plato',
        silabas: 'Tald-rik',
        pronunciacion: 'táld-rik',
        categoriaItem: 'Vajilla',
        icono: 'kitchen_plate',
        imagenPalabra: '',
        frase_et: 'Soe supp taldrikul',
        frase_es: 'Sopa caliente en el plato',
        tiempos: {
          presente: { et: 'Puhas taldrik on laua peal.', es: 'El plato limpio está sobre la mesa.' },
          pasado: { et: 'Ta sõi kogu toidu taldrikult ära.', es: 'Él/ella se comió toda la comida del plato.' },
          perfecto: { et: 'Ma olen pesnud kõik taldrikud puhtaks.', es: 'He lavado todos los platos.' },
          futuro: { et: 'Ma toon kapist veel kaks taldrikut.', es: 'Traeré del armario dos platos más.' },
          condicional: { et: 'Kas sa ulataksid mulle selle taldriku?', es: '¿Me alcanzarías ese plato?' },
          imperativo: { et: 'Aseta taldrikud ilusti lauale!', es: '¡Coloca los platos ordenadamente en la mesa!' }
        },
        nota: 'En estonio la comida se sirve "sobre" el plato (Adesivo -l: taldrikul).'
      },
      {
        id: 'kok-3',
        palabra_et: 'Lusikas',
        palabra_es: 'Cuchara',
        silabas: 'Lu-si-kas',
        pronunciacion: 'lú-si-kas',
        categoriaItem: 'Cubiertos',
        icono: 'kitchen_spoon',
        imagenPalabra: '',
        frase_et: 'Söön supi lusikaga',
        frase_es: 'Como la sopa con cuchara',
        tiempos: {
          presente: { et: 'Ma segan teed väikese lusikaga.', es: 'Revuelvo el té con una cuchara pequeña.' },
          pasado: { et: 'Lusikas kukkus kogemata põrandale.', es: 'La cuchara cayó sin querer al suelo.' },
          perfecto: { et: 'Laps on õppinud lusikaga sööma.', es: 'El niño ha aprendido a comer con cuchara.' },
          futuro: { et: 'Ma panen puhtad lusikad sahtlisse.', es: 'Pondré las cucharas limpias en el cajón.' },
          condicional: { et: 'Ma vajaksin magustoiduks väikest lusikat.', es: 'Necesitaría una cucharita para el postre.' },
          imperativo: { et: 'Võta sahtlist puhas lusikas!', es: '¡Toma del cajón una cuchara limpia!' }
        },
        nota: 'Con el caso Comitativo (-ga): lusikaga = con cuchara.'
      },
      {
        id: 'kok-4',
        palabra_et: 'Kohvitass',
        palabra_es: 'Taza de café',
        silabas: 'Koh-vi-tass',
        pronunciacion: 'kóh-vi-tass',
        categoriaItem: 'Bebidas',
        icono: 'kitchen_cup',
        imagenPalabra: '',
        frase_et: 'Kuum kohvitass laual',
        frase_es: 'Una taza de café caliente en la mesa',
        tiempos: {
          presente: { et: 'Minu lemmik kohvitass on valge.', es: 'Mi taza de café favorita es blanca.' },
          pasado: { et: 'Ta jõi hommikul suure tassi kohvi.', es: 'Él/ella bebió por la mañana una taza grande de café.' },
          perfecto: { et: 'Olen valanud kohvi sinu tassi.', es: 'He servido café en tu taza.' },
          futuro: { et: 'Ma pesen kohe selle kohvitassi ära.', es: 'Lavaré enseguida esta taza de café.' },
          condicional: { et: 'Kas sa sooviksid veel ühe tassi kohvi?', es: '¿Querrías una taza más de café?' },
          imperativo: { et: 'Võta kapist puhas kohvitass!', es: '¡Toma del armario una taza de café limpia!' }
        },
        nota: 'Después de un recipiente medidor como "tass", el líquido va en Partitivo (tass kohvi).'
      },
      {
        id: 'kok-5',
        palabra_et: 'Kööginuga',
        palabra_es: 'Cuchillo de cocina',
        silabas: 'Köö-gi-nu-ga',
        pronunciacion: 'köö-gui-nú-ga',
        categoriaItem: 'Utensilio',
        icono: 'kitchen_knife',
        imagenPalabra: '',
        frase_et: 'Lõikan leiba terava noaga',
        frase_es: 'Corto el pan con un cuchillo afilado',
        tiempos: {
          presente: { et: 'See kööginuga on väga terav.', es: 'Este cuchillo de cocina está muy afilado.' },
          pasado: { et: 'Kokk lõikas noaga köögivilju.', es: 'El chef cortó verduras con el cuchillo.' },
          perfecto: { et: 'Ma olen kööginoa juba puhtaks pesnud.', es: 'Ya he lavado el cuchillo de cocina.' },
          futuro: { et: 'Me ostame uue terava kööginoa.', es: 'Compraremos un nuevo cuchillo de cocina afilado.' },
          condicional: { et: 'Hea kööginuga teeks toiduvalmistamise lihtsaks.', es: 'Un buen cuchillo haría fácil preparar la comida.' },
          imperativo: { et: 'Ole terava noaga ettevaatlik!', es: '¡Ten cuidado con el cuchillo afilado!' }
        },
        nota: '"Nuga" pierde la "g" en genitivo: nuga -> noa -> noaga (con el cuchillo).'
      }
    ]
  },
  {
    id: 'igapaevased-fraasid',
    categoria: 'cotidiano',
    nombre: 'Igapäevased Tegevused',
    subtitulo: 'Verbos, Rutinas y Expresiones Diarias',
    descripcion: 'Secuencia completa para dominar acciones cotidianas, música, viajes y conversación fluida conjugada en todos los tiempos.',
    tiempo: '5 min',
    xp: '+120 XP',
    nivel: 'A1 - B2',
    badgeColor: '#EC4899',
    imagen: '',
    placeholderTag: 'Ilustraciones: Vida y Acciones Diarias',
    activo: true,
    items: [
      {
        id: 'cot-1',
        palabra_et: 'Tantsima',
        palabra_es: 'Bailar / Danzar',
        silabas: 'Tant-si-ma',
        pronunciacion: 'tánt-si-ma',
        categoriaItem: 'Cultura y Fiesta',
        icono: 'verb_dance',
        imagenPalabra: '',
        frase_et: 'Me tantsime kogu öö',
        frase_es: 'Bailamos toda la noche',
        tiempos: {
          presente: { et: 'Me tantsime rõõmsalt muusika saatel.', es: 'Bailamos alegremente al compás de la música.' },
          pasado: { et: 'Eile tantsisid nad peol hommikuni.', es: 'Ayer bailaron en la fiesta hasta la mañana.' },
          perfecto: { et: 'Ma olen rahvatantsu tantsinud viis aastat.', es: 'He bailado danza folclórica durante cinco años.' },
          futuro: { et: 'Suvel tantsime me Tallinna tantsupeol.', es: 'En verano bailaremos en el Festival de Danza de Tallin.' },
          condicional: { et: 'Kas sa tantsiksid minuga ühe tantsu?', es: '¿Bailarías conmigo un baile?' },
          imperativo: { et: 'Tantsi vabalt ja naudi muusikat!', es: '¡Baila libremente y disfruta la música!' }
        },
        nota: 'El Festival de la Canción y la Danza (Laulu- ja tantsupidu) es patrimonio cultural de Estonia.'
      },
      {
        id: 'cot-2',
        palabra_et: 'Ärkama',
        palabra_es: 'Despertar',
        silabas: 'Är-ka-ma',
        pronunciacion: 'är-ka-ma',
        categoriaItem: 'Rutina Matutina',
        icono: 'verb_wakeup',
        imagenPalabra: '',
        frase_et: 'Ma ärkan igal hommikul kell seitse',
        frase_es: 'Me despierto cada mañana a las siete',
        tiempos: {
          presente: { et: 'Ma ärkan vara ja teen võimlemist.', es: 'Me despierto temprano y hago ejercicio.' },
          pasado: { et: 'Täna hommikul ärkasin ma ilma äratuskellata.', es: 'Esta mañana me desperté sin despertador.' },
          perfecto: { et: 'Kas sa oled juba üles ärganud?', es: '¿Ya te has despertado?' },
          futuro: { et: 'Homme ärkame me kell kuus.', es: 'Mañana nos despertaremos a las seis.' },
          condicional: { et: 'Pühapäeval ärkaksin ma hea meelega hiljem.', es: 'El domingo me despertaría con gusto más tarde.' },
          imperativo: { et: 'Ärka üles, hommikusöök on valmis!', es: '¡Despierta, el desayuno está listo!' }
        },
        nota: 'En estonio los verbos tienen dos infinitivos principales: -ma (ärkama) y -da (ärgata).'
      },
      {
        id: 'cot-3',
        palabra_et: 'Õppima',
        palabra_es: 'Aprender / Estudiar',
        silabas: 'Õp-pi-ma',
        pronunciacion: 'õp-pi-ma',
        categoriaItem: 'Desarrollo',
        icono: 'verb_study',
        imagenPalabra: '',
        frase_et: 'Ma õpin eesti keelt iga päev',
        frase_es: 'Estudio estonio todos los días',
        tiempos: {
          presente: { et: 'Ma õpin eesti keelt suure huviga.', es: 'Estudio el idioma estonio con gran interés.' },
          pasado: { et: 'Eile õppisin ma kaks tundi järjest.', es: 'Ayer estudié durante dos horas seguidas.' },
          perfecto: { et: 'Me oleme täna palju uusi sõnu õppinud.', es: 'Hoy hemos aprendido muchas palabras nuevas.' },
          futuro: { et: 'Järgmisel aastal õpin ma Tartu Ülikoolis.', es: 'El próximo año estudiaré en la Universidad de Tartu.' },
          condicional: { et: 'Ma õpiksin kiiremini, kui elaksin Eestis.', es: 'Aprendería más rápido si viviera en Estonia.' },
          imperativo: { et: 'Õpi iga päev vähemalt viis minutit!', es: '¡Aprende cada día al menos cinco minutos!' }
        },
        nota: 'Gradación consonántica: õppima (grado fuerte pp) -> õpin (grado débil p en presente).'
      },
      {
        id: 'cot-4',
        palabra_et: 'Reisima',
        palabra_es: 'Viajar',
        silabas: 'Rei-si-ma',
        pronunciacion: 'réi-si-ma',
        categoriaItem: 'Movilidad',
        icono: 'verb_travel',
        imagenPalabra: '',
        frase_et: 'Me reisime rongiga Tartusse',
        frase_es: 'Viajamos en tren hacia Tartu',
        tiempos: {
          presente: { et: 'Ma reisin sageli mööda Baltimaid.', es: 'Viajo a menudo por los países bálticos.' },
          pasado: { et: 'Suvel reisisime me mööda Eesti saari.', es: 'En verano viajamos por las islas de Estonia.' },
          perfecto: { et: 'Kas sa oled kunagi Saaremaale reisinud?', es: '¿Has viajado alguna vez a Saaremaa?' },
          futuro: { et: 'Reedese rongiga reisime me Pärnusse.', es: 'Con el tren del viernes viajaremos a Pärnu.' },
          condicional: { et: 'Me reisiksime sügisel Lõuna-Eestisse.', es: 'Viajaríamos en otoño al sur de Estonia.' },
          imperativo: { et: 'Reisi julgelt ja avasta uusi paiku!', es: '¡Viaja con entusiasmo y descubre nuevos lugares!' }
        },
        nota: 'El medio de transporte siempre lleva el sufijo Comitativo (-ga): rongiga (en tren), bussiga (en autobús).'
      }
    ]
  }
];

const STORAGE_KEY = 'keeleleek_admin_minigames_v5';

export const getMinigames = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Error loading minigames from storage:', e);
  }
  return initialMinigamesData;
};

export const saveMinigames = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    window.dispatchEvent(new Event('storage'));
  } catch (e) {
    console.error('Error saving minigames to storage:', e);
  }
};
