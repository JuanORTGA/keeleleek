import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase env variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Comprehensive, rich multilingual content for each blog article
const fullBlogPosts = [
  {
    slug: 'e-estonia-digitaalne-uhiskond',
    categoria: 'Tehnoloogia & Innovatsioon',
    imagen_destacada: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200',
    fecha_publicacion: '2026-08-10',
    publicado: true,
    titulo_es: 'e-Estonia: La sociedad digital más avanzada del mundo',
    titulo_en: 'e-Estonia: The Most Advanced Digital Society in the World',
    titulo_et: 'e-Eesti: Maailma kõige arenenum digiühiskond',
    contenido_es: `# Estonia: La sociedad digital más avanzada del mundo

Estonia, un pequeño país báltico de apenas 1,3 millones de habitantes, ha sido nombrada por la revista Wired como "la sociedad digital más avanzada del mundo". Su transformación, que comenzó tras recuperar la independencia de la Unión Soviética en 1991, es un caso de estudio sobre cómo una nación sin recursos naturales puede construir su futuro sobre la base de la tecnología y la innovación.

## El contexto histórico: la necesidad como motor del cambio
Estonia no partía de cero, sino de "un profundo menos". Al recuperar su independencia, el país enfrentó una profunda crisis económica, inflación descontrolada y recursos públicos escasos. La digitalización no fue un lujo, sino la única vía viable para construir un Estado eficiente, transparente y con bajo costo operativo.

## La infraestructura clave: X-Road e Identidad Digital
El corazón de e-Estonia se basa en dos pilares fundamentales:
1. **Identidad Digital Obligatoria (e-ID):** Cada ciudadano posee un documento de identidad con chip criptográfico que permite firmar digitalmente cualquier trámite con plena validez jurídica europea.
2. **X-Road:** Una autopista de datos descentralizada que interconecta todas las bases de datos públicas y privadas de forma segura y en tiempo real, garantizando que el ciudadano sea siempre el dueño absoluto de su información.

## Los logros de la digitalización
Hoy en día, el **99% de los servicios públicos** en Estonia están disponibles en línea las 24 horas del día, los 365 días del año. Las únicas excepciones que aún requieren presencia física son el matrimonio y el divorcio.
- **Declaración de impuestos en 3 minutos:** El 98% de las declaraciones se presentan por internet con datos pre-rellenados.
- **e-Residency:** El primer programa del mundo que permite a emprendedores globales crear y gestionar una empresa de la Unión Europea 100% online desde cualquier lugar del planeta.
- **i-Voting:** Desde 2005, los ciudadanos pueden votar en elecciones generales y municipales desde sus ordenadores o teléfonos móviles con máxima seguridad criptográfica.

## La cuna de los Unicornios de Europa
Estonia ostenta el récord europeo de mayor cantidad de empresas "unicornio" (valoradas en más de mil millones de dólares) per cápita: gigantes como **Skype, Wise, Bolt, Playtech, Pipedrive y Veriff** nacieron en este ecosistema ágil y colaborativo.`,

    contenido_en: `# Estonia: The Most Advanced Digital Society in the World

Estonia, a small Baltic nation of just 1.3 million people, has been hailed by Wired magazine as "the most advanced digital society in the world." Its transformation, which began after restoring independence from the Soviet Union in 1991, stands as a prime case study of how a nation with scarce natural resources can forge its future on technology, trust, and innovation.

## Historical Context: Necessity as the Engine of Progress
Estonia did not start from scratch—it started from "a deep deficit." Upon regaining independence, the nation faced severe economic headwinds, galloping inflation, and depleted public resources. Digitalization was never a luxury; it was the only viable path to building an efficient, transparent, and low-cost modern state.

## Key Infrastructure: X-Road and Digital Identity
The backbone of e-Estonia rests upon two foundational pillars:
1. **Mandatory Digital Identity (e-ID):** Every resident receives a cryptographic chip-enabled card that allows them to digitally sign contracts, legal documents, and official requests with full legal validity across the European Union.
2. **X-Road:** A secure, decentralized data exchange layer that interconnects all public and private registries in real time, ensuring that citizens remain the sole owners of their personal information.

## Achievements of Digital Governance
Today, **99% of government services** in Estonia are accessible online 24/7/365. The only remaining life events requiring physical presence are marriage and divorce.
- **Tax filing in 3 minutes:** Over 98% of tax returns are filed online with automated pre-filled data.
- **e-Residency:** The world’s first government-backed digital residency program allowing global entrepreneurs to establish and run an EU-based business remotely from anywhere in the world.
- **i-Voting:** Since 2005, Estonians have been casting binding votes in municipal and parliamentary elections online with cutting-edge end-to-end cryptographic verification.

## The Unicorn Capital of Europe
Estonia holds the European record for the most unicorn startups (valued at over $1 billion) per capita: global tech leaders such as **Skype, Wise, Bolt, Playtech, Pipedrive, and Veriff** were all born in this dynamic, highly collaborative ecosystem.`,

    contenido_et: `# Eesti: Maailma kõige arenenum digiühiskond

Eestit, väikest 1,3 miljoni elanikuga Balti riiki, on ajakiri Wired nimetanud "maailma kõige arenenumaks digiühiskonnaks". Riigi digipööre, mis algas pärast iseseisvuse taastamist 1991. aastal, on eeskujulik näide sellest, kuidas loodusvaradeta riik saab rajada oma tuleviku tehnoloogiale, usaldusele ja innovatsioonile.

## Ajalooline taust: vajadus kui arengu peamine mootor
Eesti ei alustanud nullist, vaid sügavast miinusest. Pärast iseseisvuse taastamist seisis riik silmitsi majanduskriisi, hüperinflatsiooni ja nappide ressurssidega. Digitaliseerimine ei olnud luksus, vaid ainus realistlik tee luua tõhus, läbipaistev ja madalate kuludega kaasaegne riik.

## Alustalad: X-tee ja digitaalne identiteet
e-Eesti süsteem toetub kahele peamisele nurgakivile:
1. **Kohustuslik digi-ID:** Igal elanikul on krüptograafilise kiibiga isikutunnistus, mis võimaldab anda digiallkirju täieliku juriidilise kehtivusega üle kogu Euroopa Liidu.
2. **X-tee (X-Road):** Turvaline ja detsentraliseeritud andmevahetuskiht, mis ühendab riiklikud ja erasektori andmebaasid reaalajas, tagades, et andmete omanik on alati kodanik ise.

## Digitaalse riigi saavutused
Tänasel päeval on **99% avalikest teenustest** Eestis kättesaadavad internetis ööpäevaringselt. Ainsad erandid, mis nõuavad kohaletulekut, on abielu sõlmimine ja lahutus.
- **Tuludeklaratsioon 3 minutiga:** Üle 98% maksudeklaratsioonidest esitatakse veebis eelkinnitatud andmetega.
- **e-residentsus (e-Residency):** Maailma esimene programm, mis võimaldab globaalsetel ettevõtjatel luua ja juhtida Euroopa Liidu ettevõtet 100% veebis ükskõik millisest maailma punktist.
- **e-hääletamine (i-Voting):** Alates 2005. aastast saavad Eesti kodanikud hääletada parlamendi- ja kohalikel valimistel turvaliselt interneti teel.

## Euroopa ükssarvikute pealinn
Eesti hoiab Euroopas esikohta miljardidollariliste iduettevõtete ehk "ükssarvikute" arvu poolest elaniku kohta: tehnoloogiahiiud nagu **Skype, Wise, Bolt, Playtech, Pipedrive ja Veriff** on sündinud just selles viljakas ja paindlikus keskkonnas.`
  },
  {
    slug: 'tallinna-vanalinn',
    categoria: 'Ajalugu & Kultuur',
    imagen_destacada: 'https://images.unsplash.com/photo-1549144511-f099e773c147?w=1200',
    fecha_publicacion: '2026-08-08',
    publicado: true,
    titulo_es: 'Un Paseo por Tallin: La Capital Tecnológica y Medieval',
    titulo_en: 'Strolling Through Tallinn: The Medieval and High-Tech Capital',
    titulo_et: 'Jalutuskäik Tallinnas: keskaegne ja kõrgtehnoloogiline pealinn',
    contenido_es: `# El Encanto de Tallin (*Tallinna Vanalinn*)

Tallin, la capital de Estonia, ofrece un contraste fascinante entre el casco antiguo medieval mejor conservado del norte de Europa y un ecosistema tecnológico de vanguardia mundial. Es la cuna de Skype, Bolt y Wise, y la sede del programa pionero de Residencia Electrónica (*e-Residency*).

## De las Murallas de Piedra al Wi-Fi Público Gratuito
Caminar por las calles empedradas de la colina de Toompea te transporta directamente al siglo XIV. Sus torres defensivas, como la imponente *Pikk Hermann* y *Kiek in de Kök*, conviven con acogedores cafés donde los profesionales nórdicos e internacionales trabajan en remoto con conexiones ultrarrápidas.

## Una Ciudad Pensada para las Personas
Tallin fue la primera capital europea en implementar el **transporte público completamente gratuito** para todos sus residentes empadronados. Es una ciudad limpia, verde y extremadamente segura, donde la historia hanseática se funde con distritos creativos como *Telliskivi Loomelinnak*, repletos de diseño estonio, gastronomía de autor y arte urbano.`,

    contenido_en: `# The Enchantment of Tallinn (*Tallinna Vanalinn*)

Tallinn, the capital of Estonia, presents a mesmerizing contrast between the best-preserved medieval old town in Northern Europe and a world-leading high-tech startup ecosystem. It is the birthplace of Skype, Bolt, and Wise, and the headquarters of the pioneering e-Residency program.

## From Medieval Stone Walls to Blazing-Fast Free Public Wi-Fi
Strolling through the cobblestone alleys of Toompea Hill instantly transports you to the 14th century. Historic defense bastions, such as *Pikk Hermann* and *Kiek in de Kök*, seamlessly coexist with cozy specialty coffee shops where international digital nomads work seamlessly over ultra-fast fiber connections.

## A City Designed for Human Well-being
Tallinn was the first European capital to introduce **100% free public transit** for all registered residents. It is exceptionally clean, surrounded by lush coastal nature, and remarkably safe—where medieval Hanseatic heritage blends harmoniously with creative quarters like *Telliskivi Creative City*, brimming with Estonian design, indie galleries, and Nordic cuisine.`,

    contenido_et: `# Tallinna vanalinna võlu (*Tallinna Vanalinn*)

Tallinn, Eesti pealinn, pakub lummavat kontrasti Põhja-Euroopa kõige paremini säilinud keskaegse vanalinna ja maailmatasemel kõrgtehnoloogilise iduettevõtluse vahel. Siin on sündinud Skype, Bolt ja Wise ning siin asub globaalselt teedrajav e-residentsuse programm.

## Keskaegsetest kivimüüridest ülikiire tasuta Wi-Fi-ni
Jalutuskäik Toompea munakivisillutisega tänavatel viib külastaja otse 14. sajandisse. Ajaloolised kaitsetornid nagu *Pikk Hermann* ja *Kiek in de Kök* seisavad kõrvuti moodsate kohvikutega, kus kohalikud ja rahvusvahelised spetsialistid teevad kaugtööd maailmatasemel internetiühendusega.

## Inimkeskne ja turvaline elukeskkond
Tallinn oli esimene Euroopa pealinn, mis muutis **ühistranspordi kõigile elanikele täiesti tasuta**. See on roheline, puhas ja äärmiselt turvaline linn, kus hansaaegne pärand kohtub loovlinnakutega nagu *Telliskivi*, mis on tulvil Eesti kohalikku disaini, tänavakunsti ja põhjamaist tippgastronoomiat.`
  },
  {
    slug: 'eesti-loodus',
    categoria: 'Loodus & Elustiil',
    imagen_destacada: 'https://images.unsplash.com/photo-1511497584788-87676104235f?w=1200',
    fecha_publicacion: '2026-08-05',
    publicado: true,
    titulo_es: 'La Naturaleza de Estonia: Turberas y Bosques Mágicos',
    titulo_en: 'Estonian Nature: Bogs and Magic Ancient Forests',
    titulo_et: 'Eesti loodus: rabad ja maagilised põlismetsad',
    contenido_es: `# El Espectáculo Natural Estonio

Estonia es un auténtico paraíso para los amantes de la ecología y el aire puro. Cuenta con más de 2.000 islas y una de las densidades de población más bajas de Europa, lo que permite la conservación de ecosistemas únicos en el mundo, como las milenarias turberas de pantano (*raba*).

## Senderos Flotantes sobre las Turberas
Los parques nacionales, como *Lahemaa* y *Soomaa*, cuentan con extensas pasarelas de madera construidas sobre turberas intactas. Caminar por estos senderos al amanecer, envuelto en una suave niebla matutina y junto a lagunas cristalinas de agua pura y ácida, es una experiencia meditativa inolvidable.

## El Derecho de Acceso Público (*Igaüheõigus*)
En Estonia rige el principio del "derecho de todos a la naturaleza", que permite a cualquier persona pasear libremente por bosques y costas, acampar en zonas designadas y recolectar bayas silvestres y setas, fomentando una armonía total entre el ser humano y el entorno natural.`,

    contenido_en: `# The Spectacle of Estonian Wilderness

Estonia is a true haven for nature lovers and seekers of pristine clean air. With over 2,000 islands and one of Europe’s lowest population densities, it preserves pristine ecosystems, most notably ancient peat bogs (*raba*) that have evolved over thousands of years.

## Boardwalk Trails Over Ancient Bogs
National parks like *Lahemaa* and *Soomaa* feature extensive wooden boardwalks meandering across untouched wetlands. Walking these quiet trails at sunrise, embraced by early morning mist and gazing into mirror-like acidic bog pools, is an almost mystical and deeply restorative experience.

## Everyman's Right (*Igaüheõigus*)
Estonia champions the Nordic tradition of "Everyman's Right," granting everyone the freedom to explore wild forests and coastlines, camp responsibly in designated RMK shelters, and forage for wild blueberries, cloudberries, and forest mushrooms in total harmony with nature.`,

    contenido_et: `# Eesti looduse kordumatu ilu

Eesti on tõeline paradiis puhta õhu ja looduse armastajatele. Rohkem kui 2000 saare ja Euroopa ühe madalaima rahvastikutihedusega riik on suutnud säilitada unikaalseid ökosüsteeme, millest tuntuimad on tuhandete aastate vanused rabad.

## Laudteed ja rabavaikus
Rahvuspargid nagu *Lahemaa* ja *Soomaa* pakuvad suurepäraseid puidust laudteid, mis viivad otse puutumatusse rabaloodusesse. Varahommikune jalutuskäik päikesetõusu udus koos laugaste peegeldustega on unustamatu ja sügavalt rahustav elamus.

## Igaüheõigus looduses
Eestis kehtib iidne igaüheõiguse põhimõte, mis lubab kõigil vabalt metsas ja rannikul jalutada, marju ja seeni korjata ning riiklikel RMK lõkke- ja telkimisaladel ööbida, hoides loodust alati puhta ja kaitstuna.`
  },
  {
    slug: 'eesti-keel',
    categoria: 'Keeleõpe & Grammatika',
    imagen_destacada: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=1200',
    fecha_publicacion: '2026-08-01',
    publicado: true,
    titulo_es: 'El Idioma Estonio: Hermosa Complejidad Lingüística',
    titulo_en: 'The Estonian Language: Beautiful Linguistic Complexity',
    titulo_et: 'Eesti keel: kaunis lingvistiline keerukus',
    contenido_es: `# El Fascinante Idioma Estonio (*Eesti keel*)

El estonio no pertenece a la familia indoeuropea (como el español, inglés o ruso), sino a la rama **finougria**, compartiendo raíces profundas con el finés y el húngaro. Es una lengua melódica, rica en vocales y célebre por su precisión gramatical.

## Curiosidades Lingüísticas
- **Sin género gramatical:** En estonio no existen los artículos "el" o "la", ni pronombres diferenciados para "él" y "ella" (ambos se expresan con *tema* o *ta*).
- **Sin tiempo futuro gramatical:** El futuro se expresa con el presente y el contexto, reflejando una mentalidad práctica y directa.
- **14 casos gramaticales:** En lugar de utilizar múltiples preposiciones, el estonio añade terminaciones a los sustantivos para indicar posición, origen o pertenencia (*majas* = en la casa, *majast* = de la casa, *majasse* = hacia la casa).

Con la metodología paso a paso de Keeleleek, dominar la estructura y pronunciación estonia se convierte en un viaje intuitivo y gratificante.`,

    contenido_en: `# The Fascinating Estonian Language (*Eesti keel*)

Estonian does not belong to the Indo-European language family (like Spanish, English, or German); instead, it belongs to the **Finno-Ugric** family, closely related to Finnish and distantly to Hungarian. It is a melodic, vowel-rich tongue renowned for its poetic cadence and mathematical logic.

## Linguistic Highlights
- **No grammatical gender:** There are no masculine or feminine articles, nor separate pronouns for "he" and "she" (both are simply *tema* or *ta*).
- **No future tense:** The future is expressed through present tense and context, mirroring a practical and pragmatic worldview.
- **14 grammatical cases:** Instead of relying on numerous prepositions, Estonian attaches suffixes to nouns to denote location, direction, and state (*majas* = in the house, *majast* = out of the house, *majasse* = into the house).

With Keeleleek’s interactive bite-sized learning system, mastering Estonian pronunciation and grammar becomes an intuitive and rewarding journey.`,

    contenido_et: `# Erakordne ja kaunis eesti keel

Eesti keel ei kuulu indoeuroopa keelkonda, vaid kuulub **soome-ugri** keelepuu läänemeresoome rühma, olles lähedane soome keelele. See on laulva kõlaga, vokaaliderohke ja erakordselt väljendusrikas keel.

## Keele põnevad eripärad
- **Puudub grammatiline sugu:** Eesti keeles ei ole sugu ega eraldi asesõnu naiste ja meeste kohta (mõlemal juhul kasutatakse sõna *tema* või *ta*).
- **Puudub tulevikuvorm:** Tulevikku väljendatakse oleviku ja konteksti abil, mis peegeldab praktilist ja selget mõtteviisi.
- **14 käänet:** Eessõnade asemel kasutab eesti keel käändelõppe, mis muudavad lauseehituse kompaktseks ja täpseks (*majas*, *majast*, *majasse*).

Keeleleeki interaktiivsete harjutustega muutub eesti keele grammatika ja häälduse omandamine selgeks, loogiliseks ja kaasahaaravaks.`
  }
];

async function updateFullBlogContent() {
  console.log('--- Updating local JSON files ---');
  const blogDir = path.resolve('src/content/blog');
  
  for (const post of fullBlogPosts) {
    const fileName = post.slug === 'e-estonia-digitaalne-uhiskond' 
      ? 'blog_tehnoloogia.json'
      : post.slug === 'tallinna-vanalinn'
        ? 'blog_tallinn.json'
        : post.slug === 'eesti-loodus'
          ? 'blog_loodus.json'
          : 'blog_el_idioma.json';
    
    const filePath = path.join(blogDir, fileName);
    if (fs.existsSync(filePath)) {
      const existing = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      const merged = { ...existing, ...post };
      fs.writeFileSync(filePath, JSON.stringify(merged, null, 2), 'utf8');
      console.log(`Updated local JSON: ${fileName}`);
    }
  }

  console.log('--- Updating Supabase blog_posts table ---');
  try {
    for (const post of fullBlogPosts) {
      const { data: existingPost } = await supabase
        .from('blog_posts')
        .select('id')
        .eq('slug', post.slug)
        .maybeSingle();

      if (existingPost) {
        const { error: updateError } = await supabase
          .from('blog_posts')
          .update({
            titulo_es: post.titulo_es,
            titulo_en: post.titulo_en,
            titulo_et: post.titulo_et,
            contenido_es: post.contenido_es,
            contenido_en: post.contenido_en,
            contenido_et: post.contenido_et,
            categoria: post.categoria,
            imagen_destacada: post.imagen_destacada,
            fecha_publicacion: post.fecha_publicacion,
            publicado: true
          })
          .eq('id', existingPost.id);

        if (updateError) {
          console.error(`Error updating Supabase post ${post.slug}:`, updateError);
        } else {
          console.log(`Successfully updated Supabase post ${post.slug}`);
        }
      } else {
        const { error: insertError } = await supabase
          .from('blog_posts')
          .insert([post]);

        if (insertError) {
          console.error(`Error inserting Supabase post ${post.slug}:`, insertError);
        } else {
          console.log(`Successfully inserted new Supabase post ${post.slug}`);
        }
      }
    }
    console.log('ALL BLOG POSTS FULLY SYNCHRONIZED ACROSS ES, EN, ET!');
  } catch (err) {
    console.error('Supabase operation failed:', err);
  }
}

updateFullBlogContent();
