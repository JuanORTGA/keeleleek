import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

const full_en = `# Estonia: The Most Advanced Digital Society in the World

Estonia, a small Baltic nation of just 1.3 million people, has been hailed by Wired magazine as "the most advanced digital society in the world." Its transformation, which began after restoring independence from the Soviet Union in 1991, stands as a prime case study of how a nation with scarce natural resources can forge its future on technology, trust, and innovation.

## 1. Historical Context: Necessity as the Engine of Progress
Estonia did not start from scratch—it started from "a deep deficit." Upon regaining independence, the nation faced severe economic headwinds, galloping inflation, and depleted public resources. Digitalization was never a luxury; it was the only viable path to building an efficient, transparent, and low-cost modern state.

## 2. Early Strategic Decisions
- **Free Public Wi-Fi since 2002:** The Estonian government deployed free wireless internet across most populated areas long before other countries deemed it feasible.
- **Education as a Strategic Pillar:** Through the *Tiger Leap* (*Tiigrihüpe*) initiative, all Estonian schools were connected to the internet in the late 1990s. Children learn programming logic from age seven, and sustained investment in digital literacy has continued for over two decades.

## 3. Digital Identity: The Master Key to Everything
Estonia introduced its mandatory national digital ID in 2002, becoming one of the first countries in the world to bind digital identity to public services. Today, 98% of citizens hold a digital identity card enabling access to virtually all state and private services.

The system was inspired by online banking: citizens already trusted digital platforms for financial transactions; the government transferred that same trust to public governance. Estonians can monitor in real time who accesses their personal data and legally contest any unwarranted queries.

## 4. X-Road: The Invisible Backbone of the Digital State
Powering every digital service in Estonia is **X-Road** (*X-tee*), a decentralized data exchange platform launched in 2001. It is open-source middleware that allows disparate public and private sector databases to communicate securely and instantaneously.

**How does it work?** Each public institution (healthcare, police, tax board, business registry) maintains its own databases. X-Road connects them securely without creating a vulnerable centralized honey-pot. This enables the **once-only principle**: citizens provide their information once, and state institutions reuse it internally.

### Key X-Road Metrics:
- Over 52,000 organizations as indirect users
- 2.2+ billion annual transactions
- 3,000+ electronic services available
- Implemented in over 20 nations, including Finland, Iceland, and Japan
- Saves Estonia over 1,345 years of working time annually by eliminating bureaucratic red tape.

## 5. Digital Public Services: 99% of Procedures Online
Estonia has digitalized 99% of all public services. From casting votes to renewing driver licenses, reviewing medical records, or registering a newborn child, everything is accessible 24/7/365.
- **Tax filing in 5 minutes:** The tax authority pre-fills nearly all data; citizens simply review and click confirm. Over 98% of returns are submitted online.
- **i-Voting:** Estonia pioneered internet voting for all national and municipal elections in 2007. In the 2023 parliamentary elections, over 51.1% of votes were cast online with state-of-the-art cryptographic verification.
- **Digital Healthcare:** Electronic health records, digital prescriptions, and test results are centralized and accessible, fulfilling EU Digital Decade targets years ahead of schedule.
- **Paperless Government (since 2000):** Cabinet meetings were reduced from five hours to just 30 minutes thanks to digitized workflows.

## 6. e-Residency: The World’s First Global Digital Identity
In 2014, Estonia launched **e-Residency**, offering a government-issued digital identity to non-residents worldwide.
- **What it offers:** Global entrepreneurs can establish and manage a 100% EU-based company remotely, sign binding contracts, access European banking, and declare taxes from anywhere in the world.
- **Key metrics (2025):** Over 132,000 e-residents from 185 countries, founding more than 30,000 companies and generating over €125M in direct tax revenues in 2025 alone.

## 7. Estonia at a Glance (2025)
- **Population:** 1.3 million
- **Internet penetration:** 93.2% (95% of households)
- **Digitalized public services:** 99%
- **Citizens with digital ID:** 98%
- **Cloud adoption among enterprises:** 52.6% (EU leader)
- **Online voting (2023 elections):** 51.1%

## 8. Digital Inclusion Across All Generations
Despite rapid technological advancement, Estonia places high priority on elderly inclusion. In recent elections, over 33% of digital votes came from citizens aged 55+. Interfaces are clean and intuitive, ensuring nobody is left behind.

## 9. Keys to the Estonian Success Story
1. **Long-term Political Consensus:** Unbroken commitment across successive governments since the 1990s.
2. **Public-Private Synergy:** Close partnership with tech, banking, and academic institutions.
3. **Radical Transparency:** Full citizen oversight of state data queries builds unshakeable institutional trust.
4. **Open-Source Philosophy:** Core components like X-Road are open and shared globally.

## 10. The Horizon: Artificial Intelligence and Proactive Services
Estonia is actively integrating AI (*Bükratt*) across public administration. The government is moving toward **proactive public services**, where the state automatically triggers welfare benefits, family allowances, and healthcare reminders without citizens having to apply.

## Conclusion
Estonia proves that population size is never a barrier to innovation. Propelled by necessity and guided by long-term vision, it has built a digital state model defined by efficiency, transparency, and trust. As former President Toomas Hendrik Ilves famously put it: *"You cannot bribe a computer."*`;

const full_et = `# Eesti: Maailma kõige arenenum digiühiskond

Eestit, väikest 1,3 miljoni elanikuga Balti riiki, on ajakiri Wired nimetanud "maailma kõige arenenumaks digiühiskonnaks". Riigi digipööre, mis algas pärast iseseisvuse taastamist 1991. aastal, on eeskujulik näide sellest, kuidas loodusvaradeta riik saab rajada oma tuleviku tehnoloogiale, usaldusele ja innovatsioonile.

## 1. Ajalooline taust: vajadus kui arengu peamine mootor
Eesti ei alustanud nullist, vaid sügavast miinusest. Pärast iseseisvuse taastamist seisis riik silmitsi majanduskriisi, hüperinflatsiooni ja nappide ressurssidega. Digitaliseerimine ei olnud luksus, vaid ainus realistlik tee luua tõhus, läbipaistev ja madalate kuludega kaasaegne riik.

## 2. Varajased strateegilised otsused
- **Tasuta avalik Wi-Fi alates 2002. aastast:** Eesti valitsus rajas tasuta traadita interneti leviala enamikesse asustatud piirkondadesse palju varem kui teised riigid seda võimalikuks pidasid.
- **Haridus kui strateegiline alustala:** Tänu programmile *Tiigrihüpe* ühendati 1990. aastate lõpuks kõik Eesti koolid internetti. Lapsed õpivad programmeerimise loogikat juba alates seitsmendast eluaastast.

## 3. Digitaalne identiteet: võti kõigi teenuste juurde
Eesti võttis kohustusliku digitaalse isikutunnistuse kasutusele 2002. aastal, olles üks esimesi riike maailmas, mis sidus digitaalse identiteedi riiklike teenustega. Tänasel päeval omab 98% kodanikest digi-ID-d, mis võimaldab ligipääsu peaaegu kõigile avalikele ja erateenustele.

Süsteemi eeskujuks oli internetipank: kodanikud usaldasid juba digisüsteeme oma rahaasjades ning riik viis selle usalduse üle avalikesse teenustesse. Eestlased saavad reaalajas näha, kes on nende isikuandmeid vaadanud, ning ebaseadusliku päringu korral selle vaidlustada.

## 4. X-tee (X-Road): digiriigi nähtamatu selgroog
Iga digiteenuse taga Eestis seisab **X-tee** (*X-Road*), 2001. aastal käivitatud turvaline andmevahetusplatvorm. Tegemist on avatud lähtekoodiga tarkvaraga, mis võimaldab avaliku ja erasektori erinevatel infosüsteemidel suhelda turvaliselt ja reaalajas.

**Kuidas see töötab?** Igal asutusel (politsei, tervishoid, maksuamet, äriregister jne) on oma infosüsteem. X-tee ühendab need omavahel ilma keskse andmebaasita. See võimaldab rakendada **ühekordsuse põhimõtet** (*once-only principle*): kodanik esitab oma andmed riigile vaid ühe korra ja riigiasutused vahetavad neid omavahel turvaliselt.

### X-tee peamised näitajad:
- Rohkem kui 52 000 organisatsiooni kaudsete kasutajatena
- Üle 2,2 miljardi tehingu aastas
- Rohkem kui 3000 saadaolevat e-teenust
- Kasutusel rohkem kui 20 riigis (sh Soome, Island ja Jaapan)
- Hoiab Eestis igal aastal kokku üle 1345 aasta tööaega tänu bürokraatia vähendamisele.

## 5. Digitaalsed avalikud teenused: 99% toimingutest veebis
Eestis on digitaliseeritud 99% avalikest teenustest. Alates hääletamisest ja juhiloa pikendamisest kuni terviseloo vaatamise või elukoha registreerimiseni – kõik on kättesaadav ööpäevaringselt.
- **Tuludeklaratsioon 5 minutiga:** Maksu- ja Tolliamet eeltäidab suurema osa deklaratsioonist; kodanik peab andmed vaid üle vaatama ja kinnitama. Üle 98% deklaratsioonidest esitatakse veebis.
- **e-hääletamine (i-Voting):** Eesti võimaldab internetis hääletada alates 2007. aastast. 2023. aasta Riigikogu valimistel anti esmakordselt üle poole häältest (51,1%) turvaliselt interneti teel.
- **Digitaalne tervishoid:** Digiretseptid, haiguslood ja terviseandmed on koonduvad patsiendiportaali, täites EL-i digikümnendi eesmärgid aastaid enne tähtaega.
- **Paberivaba valitsus (alates 2000):** Valitsuse istungite kestus lühenes viielt tunnilt 30 minutile tänu digitaalsele töövoole.

## 6. e-residentsus (e-Residency): maailma esimene globaalne digi-ID
2014. aastal käivitas Eesti programmi **e-Residency**, mis pakub valitsuse väljastatud digitaalset identiteeti välismaalastele.
- **Mida see võimaldab?** Ettevõtjad üle maailma saavad asutada ja juhtida 100% EL-is asuvat ettevõtet täielikult veebis, anda digiallkirju ning hallata pangandust ükskõik millisest maailma nurgast.
- **Tulemused (2025):** Üle 132 000 e-residendi 185 riigist on asutanud enam kui 30 000 ettevõtet, tuues riigikassasse üle 125 miljoni euro maksutulu aastas.

## 7. Eesti numbrites (2025)
- **Rahvaarv:** 1,3 miljonit
- **Internetiühendusega majapidamised:** 95%
- **Digitaliseeritud avalikud teenused:** 99%
- **Digi-ID omanike osakaal:** 98%
- **Pilvetehnoloogia kasutus ettevõtetes:** 52,6% (Euroopa Liidu liider)
- **e-hääletamine (2023 valimised):** 51,1%

## 8. Digitaalne kaasatus läbi kõigi põlvkondade
Hoolimata kõrgest tehnoloogilisest tasemest pöörab Eesti suurt tähelepanu eakate kaasamisele. Viimastel valimistel anti üle 33% e-häältest üle 55-aastaste kodanike poolt. Süsteemid on disainitud lihtsaks ja ligipääsetavaks.

## 9. Eesti eduloo peamised tegurid
1. **Pikaajaline poliitiline konsensus:** Kõik valitsused on toetanud e-Eesti arengut alates 1990. aastatest.
2. **Avaliku ja erasektori koostöö:** Tihe partnerlus pankade, telekomiettevõtete ja ülikoolidega.
3. **Usaldus ja läbipaistvus:** Kodanikel on täielik ülevaade sellest, kes ja millal nende andmetele ligi pääseb.
4. **Avatud lähtekood:** X-tee ja teised lahendused on avatud ja globaalselt jagatavad.

## 10. Tulevik: tehisintellekt ja proaktiivsed teenused
Eesti liigub edasi tehisintellekti (*Bükratt*) integreerimisega avalikesse teenustesse. Riik arendab **proaktiivseid teenuseid**, kus toetused ja meeldetuletused käivituvad automaatselt elusündmuste (näiteks lapse sünd) põhjal ilma eraldi taotlust esitamata.

## Kokkuvõte
Eesti tõestab, et rahvaarvu suurus ei ole takistuseks digitaalsele innovatsioonile. Vajadusest sündinud ja visiooniga ellu viidud mudel ühendab tõhususe, usalduse ja läbipaistvuse. Nagu ütles president Toomas Hendrik Ilves: *"Arvutile ei saa anda altkäemaksu."*`;

async function updatePost() {
  const { error } = await supabase
    .from('blog_posts')
    .update({
      titulo_en: 'e-Estonia: The Most Advanced Digital Society in the World',
      titulo_et: 'e-Eesti: Maailma kõige arenenum digiühiskond',
      contenido_en: full_en,
      contenido_et: full_et
    })
    .eq('slug', 'tehnoloogia-eestis');

  if (error) {
    console.error('Error updating tehnoloogia-eestis in Supabase:', error);
  } else {
    console.log('SUCCESS: tehnoloogia-eestis updated with full EN and ET content in Supabase!');
  }

  // Also check if any other posts have short translations
  const { data: allPosts } = await supabase.from('blog_posts').select('*');
  console.log('\n--- Status of all posts in Supabase ---');
  allPosts.forEach(p => {
    console.log(`SLUG: ${p.slug} | ES: ${(p.contenido_es||'').length} | EN: ${(p.contenido_en||'').length} | ET: ${(p.contenido_et||'').length}`);
  });
}

updatePost();
