/**
 * Evenemangskalender — verifierad mot arrangörssidor (aug 2026).
 * Hemmaplan-marknader: https://hemmaplanmedia.se/event
 * Past dates auto-hide i appen. Tider kan ändras — käll-URL i `source`.
 */
const FALLBACK_IMG = "/assets/hero/2.webp";
// `kids: true` = barn-/familjeevenemang (filtret "Med barn" på evenemangssidan).

export const events = [
  {
    host: "Hökeriet",
    venue: "hokeriet",
    title: "Sommarkväll med Live-Jazz",
    date: "2026-08-07",
    when: "Fre 7 aug · 19–21",
    time: "19:00 – 21:00",
    cat: "KULTUR",
    note: "Mat och livejazz på Hökeriet, Orkesta Granby Gård — Jan Levander med trion Jazz Latitude 59° (barytonsax, gitarr, kontrabas). Från 495 kr/person via Hökeriets bokning.",
    img: "/assets/evenemang/hokeriet-live-jazz/cover.webp",
    source: "https://hokeriet.understory.io/sv/experience/e5f1d480e8599f924086394b90a1fbab",
  },
  {
    host: "Orkesta Bygdegård Lindholmen",
    venue: "orkesta-bygdegard",
    title: "Utomhusbio – Grannfejden",
    date: "2026-08-09",
    when: "Sön 9 aug · 21–23",
    time: "21:00 – 23:00",
    cat: "KULTUR",
    note: "Fri entré till utomhusbio vid Orkesta bygdegård — feelgoodfilmen Grannfejden. Ta med filt eller campingstol; popcorn och biosnacks till försäljning.",
    img: "/assets/evenemang/utomhusbio-grannfejden/cover.webp",
    source: "https://www.orkestahembygd.se/event",
  },
  {
    host: "Tuna Bio / Kultur Vallentuna",
    venue: "vallentuna-teater",
    title: "Lovbio: Vaiana",
    date: "2026-08-13",
    addedDate: "2026-08-10",
    when: "Tor 13 aug · 14:00",
    time: "14:00 – 15:30",
    cat: "KULTUR",
    kids: true,
    note: "Lovbio på Vallentuna Teater — Disneys Vaiana i live action. Biljetter 90 kr via Nortic.",
    img: "/assets/evenemang/lovbio-vaiana/cover.webp",
    source: "https://nortic.se/ticket/event/82660",
  },
  {
    host: "Gravröset Festival / Svista",
    venue: "svista",
    title: "Gravröset Festival",
    date: "2026-08-14",
    endDate: "2026-08-16",
    when: "Fre–sön 14–16 aug",
    time: "12:00 – 14:00 (sön)",
    cat: "FESTIVAL",
    note: "Experimentell musik- och konstfestival i Svista, Brottby. Biljett krävs; arrangören anger att medlemskap i kulturföreningen gäller.",
    img: "/assets/evenemang/gravroset/cover.webp",
    source: "https://billetto.se/e/gravroset-festival-2026-biljetter-1859379",
  },
  {
    host: "Väsby kvarnförening / Kultur Vallentuna",
    venue: "vasby-kvarn",
    title: "Drop-in Väsby kvarn",
    date: "2026-08-15",
    addedDate: "2026-08-10",
    when: "Lör 15 aug · 12–14",
    time: "12:00 – 14:00",
    cat: "KULTUR",
    note: "Lördagsöppet i Väsby kvarn vid Kvarnbadet — bemannad kvarn, utställning om historien och funktionen. Packa gärna picknick. Fri entré.",
    img: "/assets/evenemang/drop-in-vasby-kvarn/cover.webp",
    source: "https://www.vallentuna.se/evenemang-och-upplevelser/evenemangskalender/2026/08/drop-in-vasby-kvarn2/",
  },
  {
    host: "VaDoM / Vallentuna Dans och Musikförening",
    venue: "rosenlundsvagen-14",
    title: "Living Room Concert — Roslagens ungdomsspelmanslag",
    date: "2026-08-18",
    addedDate: "2026-08-14",
    when: "Tis 18 aug · 19:00",
    time: "19:00 – 20:00",
    cat: "KULTUR",
    note: "Folkmusik i trädgården på Rosenlundsvägen 14, östra Bällsta — Roslagens spelmanslags ungdomssektion. Ta med något att sitta på och kaffekorg. Fri entré.",
    img: "/assets/evenemang/living-room-concert-vadom/cover.webp",
    source: "https://vadom.se/program.html",
  },
  {
    host: "Orkesta Bygdegård Lindholmen",
    venue: "orkesta-bygdegard",
    title: "Brädspelskväll",
    date: "2026-08-19",
    when: "Ons 19 aug · 18–21",
    time: "18:00 – 21:00",
    cat: "KULTUR",
    note: "Gratis brädspelskväll i Orkesta Bygdegård (Lindholmsvägen 245). Brett urval för alla åldrar — ta med spel eller låna på plats.",
    img: "/assets/evenemang/bradspelskvall/cover.webp",
    source: "https://www.orkestahembygd.se/event",
  },
  {
    host: "Hökeriet",
    venue: "hokeriet",
    title: "Sommarbuffé på Hökeriet",
    date: "2026-08-21",
    when: "Fre 21 aug · 19–21",
    time: "19:00 – 21:00",
    cat: "MAT",
    note: "Sensommarbuffé med långbord i växthuset och sång av Maria — den årliga traditionen är tillbaka. Från 495 kr/person via Hökeriets bokning.",
    img: "/assets/evenemang/hokeriet-sommarbuffe/cover.webp",
    source: "https://hokeriet.understory.io/sv/experience/b84495386fe4ab5e3eeed34adb116d9d",
  },
  {
    host: "Orkesta Bygdegård Lindholmen",
    venue: "orkesta-bygdegard",
    title: "Linedance en-dagskurs",
    date: "2026-08-22",
    when: "Lör 22 aug · 10–13",
    time: "10:00 – 13:00",
    cat: "KULTUR",
    note: "Prova-på linedance utan partner i Orkesta hembygdsgård. Inga förkunskaper krävs — instruktör Linda Blumenthal (Bara man Vill). Se bygdegårdens kalender för pris/anmälan.",
    img: "/assets/evenemang/linedance-en-dagskurs/cover.webp",
    source: "https://www.orkestahembygd.se/event",
  },
  {
    host: "Väsby kvarnförening / Kultur Vallentuna",
    venue: "vasby-kvarn",
    title: "Drop-in Väsby kvarn",
    date: "2026-08-22",
    addedDate: "2026-08-10",
    when: "Lör 22 aug · 12–14",
    time: "12:00 – 14:00",
    cat: "KULTUR",
    note: "Lördagsöppet i Väsby kvarn vid Kvarnbadet — bemannad kvarn och utställning. Packa gärna picknick. Fri entré. Kvarnens dag (större fest) är 5 september.",
    img: "/assets/evenemang/drop-in-vasby-kvarn/cover.webp",
    source: "https://www.vallentuna.se/evenemang-och-upplevelser/evenemangskalender/2026/08/drop-in-vasby-kvarn3/",
  },
  {
    host: "Bara man Vill",
    venue: "rosendalsskolan-sodra",
    title: "Linedance — Kickoff & gratis prova på",
    date: "2026-08-23",
    when: "Sön 23 aug · 17–20:30",
    time: "17:00 – 20:30",
    cat: "KULTUR",
    note: "Gratis kickoff inför höstens linedance-terminer: prova på 17–18 (ingen föranmälan), gemensam dans ca 18–20:30. Rosendalsskolan Södras matsal, Teknikvägen 25.",
    img: "/assets/evenemang/bara-man-vill-kickoff/cover.webp",
    source: "https://baramanvill.se/2026/07/24/kickoff-och-gratis-prova-pa-23-8/",
  },
  {
    host: "Tuna Bio / Kultur Vallentuna",
    venue: "vallentuna-teater",
    title: "Bio Halvåtta: The Invite",
    date: "2026-08-27",
    addedDate: "2026-08-10",
    when: "Tor 27 aug · 19:30",
    time: "19:30 – 21:30",
    cat: "KULTUR",
    note: "Bio på Vallentuna Teater — dramakomedi av Olivia Wilde med Seth Rogen, Penélope Cruz och Edward Norton. Biljetter 120 kr via Nortic.",
    img: "/assets/evenemang/bio-halvatta-the-invite/cover.webp",
    source: "https://nortic.se/ticket/event/85436",
  },
  {
    host: "Vallentuna Kulturhus",
    venue: "vallentuna-kulturhus",
    title: "Scenfredag – Axman Band",
    date: "2026-08-28",
    when: "Fre 28 aug · 19:00",
    time: "19:00 – 21:00",
    cat: "KULTUR",
    note: "Blues och rock på Caféscenen i Vallentuna Kulturhus. Insläpp från 18:30. Biljetter från 150 kr via Nortic (även biblioteket).",
    img: "/assets/evenemang/scenfredag-axman-band/cover.webp",
    source: "https://www.nortic.se/ticket/show/353467",
  },
  {
    host: "Hökeriet",
    venue: "hokeriet",
    title: "Viskväll med Lindar och Liljor",
    date: "2026-08-28",
    when: "Fre 28 aug · 19–21",
    time: "19:00 – 21:00",
    cat: "KULTUR",
    note: "Visor och folkmusik på Hökeriet, Orkesta Granby Gård — duon Lindar och Liljor med Dan Andersson, vallmusik och egna visor. Ca 2 timmar. Biljetter från 495 kr/person via Hökeriets bokning.",
    img: "/assets/evenemang/viskvall-lindar-och-liljor/cover.webp",
    source: "https://hokeriet.understory.io/sv/experience/b49ea0ae822f1cd02f8b2755242700d2",
  },
  {
    host: "Vallentuna kommun",
    venue: "vallentuna-ip",
    title: "Naturen och idrottens dag",
    date: "2026-08-29",
    when: "Lör 29 aug · 11–14",
    time: "11:00 – 14:00",
    cat: "NATUR",
    kids: true,
    note: "Prova-på-dag på Vallentuna IP med ~30 föreningar och aktörer — idrott, fritid och natur för hela familjen. Fri entré. Samma dag som Smaka på Vallentuna i Markim.",
    img: "/assets/upplev/vallentuna-naturreservat/cover.webp",
    source: "https://www.vallentuna.se/fritid-och-kultur/kulturskola/aktuellt-och-evenemang/",
  },
  {
    host: "Langhard Lantbruk",
    venue: "langhard-lantbruk",
    title: "Smaka på Vallentuna",
    date: "2026-08-29",
    when: "Lör 29 aug · 11–14",
    time: "11:00 – 14:00",
    cat: "MAT",
    note: "Lokal matdag på Langhard Lantbruk, Lena 50 i Markim. Matmakare, föreläsning och smakprover (anmälan krävs för att smaka, enligt arrangören).",
    img: "/assets/evenemang/smaka-pa-vallentuna/cover.webp",
    source: "https://upplandsbygd.se/save-the-date-smaka-pa-vallentuna/",
  },
  {
    host: "Hökeriet",
    venue: "hokeriet",
    title: "Granby Vikingagård — guidad visning",
    date: "2026-08-30",
    when: "Sön 30 aug · 14–15",
    time: "14:00 – 15:00",
    cat: "NATUR",
    note: "Personlig guidning till vikingagården vid Granbyhällen — hallbyggnad, gravar och gårdsliv under yngre järnåldern. Samling vid Hökeriet. Från 200 kr/person.",
    img: "/assets/evenemang/hokeriet-granby-vikingagard/cover.webp",
    source: "https://hokeriet.understory.io/sv/experience/9ec9190d8fe8512ca0d843c783c85ec7",
  },
  {
    host: "Vallentuna Hockey",
    venue: "vallentuna-ishall",
    title: "Vallentuna Hockey Week",
    date: "2026-09-04",
    endDate: "2026-09-12",
    when: "4–12 sep",
    time: "Matcher kväll/helg",
    cat: "SPORT",
    note: "Hockeyfest i Vallentuna Ishall (Parkvägen 3): bl.a. VHF–Huddinge 4/9, AIK–BIK Karlskoga 9/9 och Hammarby-dubbel 12/9. Grill, öl och musik utomhus — biljetter via hockeyweek.se.",
    img: "/assets/og.jpg",
    source: "https://hockeyweek.se/",
  },
  {
    host: "Frösunda Hembygdsförening / Sunda Frön",
    venue: "frosunda-station",
    title: "Frösunda skördemarknad",
    date: "2026-09-05",
    when: "Lör 5 sep · 11–14",
    time: "11:00 – 14:00",
    cat: "MARKNAD",
    note: "Liten skördemarknad vid Frösunda station — grönsaker, hantverk, perenner, äppelsortbestämning, korvgrillning, loppis och hembygdsföreningens fika. Välkommen som besökare eller försäljare (Swish).",
    img: "/assets/evenemang/frosunda-skordemarknad/cover.webp",
    source: "https://www.hembygd.se/frosunda/activities/56301",
  },
  {
    host: "Väsby kvarnförening / Kultur Vallentuna",
    venue: "vasby-kvarn",
    title: "Kvarnens dag",
    date: "2026-09-05",
    addedDate: "2026-08-10",
    when: "Lör 5 sep · 12–15",
    time: "12:00 – 15:00",
    cat: "MARKNAD",
    note: "Familjefest vid Väsby kvarn nära Kvarnbadet — sång, musik, ponnyridning (4H), pyssel, korvgrillning (scouterna) och utställning i kvarnen. Fri entré.",
    img: "/assets/evenemang/kvarnens-dag/cover.webp",
    source: "https://www.vallentuna.se/evenemang-och-upplevelser/evenemangskalender/2026/09/kvarnens-dag/",
  },
  {
    host: "Orkesta hembygdsförening",
    venue: "orkesta-bygdegard",
    title: "Höstfest / Skördefest i Lindholmen",
    date: "2026-09-06",
    when: "Sön 6 sep · 11–15",
    time: "11:00 – 15:00",
    cat: "MARKNAD",
    note: "Fri entré till höstfest/skördefest i Lindholmen och Orkesta hembygdsgård: utställare, foodtruck Super Burger, café med Ljuvliga bakverk, ponnyridning, pilkastning, fiskdamm, lyckohjul och korta föredrag inne i hembygdsgården.",
    img: "/assets/evenemang/skordefest-lindholmen/cover.webp",
    source: "https://www.orkestahembygd.se/event",
  },
  {
    host: "Hökeriet",
    venue: "hokeriet",
    title: "Kokroki",
    date: "2026-09-19",
    addedDate: "2026-09-03",
    when: "Lör 19 sep · 10–14",
    time: "10:00 – 14:00",
    cat: "KULTUR",
    note: "Krokimålning med levande kor som modeller på Orkesta Granby Gård — ledning konstnären Åsa Alneng. Material ingår, lunch serveras. Från 875 kr/person via Hökeriets bokning.",
    img: "/assets/evenemang/kokroki-hokeriet/cover.webp",
    source: "https://hokeriet.understory.io/sv/experience/e19426ad-c1a7-4465-8ea8-675c429256d8",
  },
  {
    host: "Vallentuna Hembygdsförening",
    venue: "vallentuna-kulturhus",
    title: "Hembygdstorsdag — Porkalaparentesen",
    date: "2026-09-03",
    addedDate: "2026-08-14",
    when: "Tor 3 sep · 19:00",
    time: "19:00 – 20:00",
    cat: "KULTUR",
    note: "Föreläsning i Kulturrummet, Vallentuna Kulturhus — Henrik Wirén om Porkalaparentesen 1944–1956 (sovjetisk bas på Finlands sydkust). Första torsdagen i månaden.",
    img: "/assets/evenemang/hembygdstorsdag-porkala/cover.webp",
    source: "https://www.hembygd.se/vallentuna/activities/55941",
  },
  {
    host: "Jano / Vallentuna Teater",
    venue: "vallentuna-teater",
    title: "Jano — Sylvia Vrethammar",
    date: "2026-09-20",
    when: "Sön 20 sep · 18:30",
    time: "18:30",
    cat: "KULTUR",
    note: "Jazzklubben Jano på Vallentuna Teater (Gymnasievägen 4B). Café från 17:30, konsert 18:30. Biljetter via Nortic eller Vallentuna bibliotek.",
    img: "/assets/evenemang/jano-sylvia-vrethammar/cover.webp",
    source: "https://www.nortic.se/ticket/show/344818",
  },
  {
    host: "Vallentuna Bluesförening / Kultur Vallentuna",
    venue: "vallentuna-teater",
    title: "B.B. & The Blues Shacks",
    date: "2026-10-02",
    addedDate: "2026-08-10",
    when: "Fre 2 okt · 19:00",
    time: "19:00 – 21:00",
    cat: "KULTUR",
    note: "Tyska bluesbandet B.B. & The Blues Shacks på Vallentuna Teater. Insläpp från 18:30. Biljetter från 200 kr via Nortic.",
    img: "/assets/evenemang/bb-and-the-blues-shacks/cover.webp",
    source: "https://nortic.se/ticket/show/353486",
  },
  {
    host: "Vallentuna Hembygdsförening",
    venue: "vallentuna-kulturhus",
    title: "Hembygdstorsdag — Svensk militärmusik",
    date: "2026-10-01",
    addedDate: "2026-08-14",
    when: "Tor 1 okt · 19:00",
    time: "19:00 – 20:00",
    cat: "KULTUR",
    note: "Föreläsning i Kulturrummet, Vallentuna Kulturhus — svensk militärmusik genom femhundra år (jubileumsår 2026). Första torsdagen i månaden.",
    img: "/assets/evenemang/hembygdstorsdag-militarmusik/cover.webp",
    source: "https://www.hembygd.se/vallentuna/activities/55942",
  },
  {
    host: "Jano / Vallentuna Teater",
    venue: "vallentuna-teater",
    title: "Jano — Hans Backenroth Quartet",
    date: "2026-10-04",
    when: "Sön 4 okt · 18:30",
    time: "18:30",
    cat: "KULTUR",
    note: "Jazzkväll med Hans Backenroth Quartet på Vallentuna Teater. Café från 17:30. Biljetter via Nortic eller biblioteket.",
    img: "/assets/evenemang/jano-hans-backenroth/cover.webp",
    source: "https://www.nortic.se/ticket/show/344820",
  },
  {
    host: "Kultur Vallentuna / Riksteatern",
    venue: "vallentuna-teater",
    title: "Riksteatern: Den enfaldige mördaren",
    date: "2026-10-08",
    addedDate: "2026-08-10",
    when: "Tor 8 okt · 19:00",
    time: "19:00 – 21:30",
    cat: "KULTUR",
    note: "Pjäs av Dennis Magnusson på Vallentuna Teater, inspirerad av Hans Alfredsons film. Ca 2,5 h inkl. paus. Biljetter 390 kr (ung t.o.m. 26 år 340 kr) via Nortic.",
    img: "/assets/evenemang/riksteatern-den-enfaldige-mordaren/cover.webp",
    source: "https://nortic.se/ticket/event/81913",
  },
  {
    host: "Kultur Vallentuna / Smakresan Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "Tema MAT & Smakresan Vallentuna",
    date: "2026-10-10",
    addedDate: "2026-09-14",
    when: "Lör 10 okt · 10–15",
    time: "10:00 – 15:00",
    cat: "MAT",
    note: "Matfest i Vallentuna Kulturhus — utställare, smakprover, film, presentationer och föredrag. Fri entré. Förboka kostnadsfri Vallentunatallrik senast 5/10 via Smakresan.",
    img: "/assets/evenemang/tema-mat-smakresan/cover.webp",
    source:
      "https://www.vallentuna.se/evenemang-och-upplevelser/evenemangskalender/2026/10/tema-mat--smakresan-vallentuna/",
  },
  {
    host: "Kultur Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "Kulturlunch: Jag har ett abnormt konstbegär",
    date: "2026-10-14",
    addedDate: "2026-10-12",
    when: "Ons 14 okt · 12–13",
    time: "12:00 – 13:00",
    cat: "KULTUR",
    note: "Teatermonolog med Peter Perski som Isaac Grünewald — Kulturrummet, Vallentuna Kulturhus. Biljett med lunchwrap och dryck 130 kr, utan mat 100 kr.",
    img: "/assets/evenemang/kulturlunch-konstbegar/cover.webp",
    source:
      "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-09-22-kulturlunch-jag-har-ett-abnormt-konstbegar",
  },
  {
    host: "Kultur Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "Föreställning: Under ytan",
    date: "2026-10-16",
    addedDate: "2026-10-12",
    when: "Fre 16 okt · 19–21",
    time: "19:00 – 21:00",
    cat: "KULTUR",
    note: "Svart humor och smärtsamma sanningar med Lars Bethke och Dag Andersson — Kulturrummet, Vallentuna Kulturhus. Biljetter från 150 kr via Nortic.",
    img: "/assets/evenemang/under-ytan/cover.webp",
    source: "https://www.nortic.se/ticket/show/356901",
  },
  {
    host: "Kultur Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "barnKUL: Musikmums",
    date: "2026-10-17",
    addedDate: "2026-10-12",
    when: "Lör 17 okt · 11–12",
    time: "11:00 – 12:00",
    cat: "KULTUR",
    kids: true,
    note: "Ramsor, sång och rörelse för barn 3–5 år med vuxen — tema höst, under ledning av musikpedagog Paula Ekström. Kulturrummet, Vallentuna Kulturhus. Gratis, ingen föranmälan.",
    img: "/assets/evenemang/barnkul-musikmums-hostlek/cover.webp",
    source:
      "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-10-08-barnkul-musikmums",
  },
  {
    host: "Orkesta Bygdegård Lindholmen",
    venue: "orkesta-bygdegard",
    title: "Pub & musikquiz",
    date: "2026-10-17",
    when: "Lör 17 okt · 19–22",
    time: "19:00 – 22:00",
    cat: "KULTUR",
    note: "Pub- och musikquizkväll i Orkesta Bygdegård kl. 19–22. Samla lag eller kom solo — följ bygdegårdens kanaler för bord/biljett.",
    img: "/assets/evenemang/pub-musikquiz/cover.webp",
    source: "https://www.orkestahembygd.se/event",
  },
  {
    host: "Jano / Vallentuna Teater",
    venue: "vallentuna-teater",
    title: "Jano — Carin Lundin / Ronnie Gardiner",
    date: "2026-10-18",
    when: "Sön 18 okt · 18:30",
    time: "18:30",
    cat: "KULTUR",
    note: "Carin Lundin och Ronnie Gardiner Quartet hos Jano på Vallentuna Teater. Café från 17:30. Biljetter via Nortic eller biblioteket.",
    img: "/assets/evenemang/jano-carin-lundin-ronnie-gardiner/cover.webp",
    source: "https://www.nortic.se/ticket/show/344861",
  },
  {
    host: "Vallentuna Bluesförening / Kultur Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "Scenfredag – Mr Bob’s Machinery",
    date: "2026-10-23",
    addedDate: "2026-08-10",
    when: "Fre 23 okt · 19:00",
    time: "19:00 – 21:00",
    cat: "KULTUR",
    note: "Releasegig på Caféscenen i Vallentuna Kulturhus med Mr Bob’s Machinery från södra Uppland. Servering via Café Triften. Biljetter från 150 kr via Nortic eller biblioteket.",
    img: "/assets/evenemang/scenfredag-mr-bobs-machinery/cover.webp",
    source: "https://nortic.se/ticket/show/353483",
  },
  {
    host: "Tuna Bio / Kultur Vallentuna",
    venue: "vallentuna-teater",
    title: "Lovbio: Nelly Rapp – Porten till underjorden",
    date: "2026-10-29",
    addedDate: "2026-10-28",
    when: "Tor 29 okt · 14:00",
    time: "14:00 – 15:30",
    cat: "KULTUR",
    kids: true,
    note: "Lovbio på Vallentuna Teater — äventyrsfilm efter Martin Widmarks böcker om Nelly Rapp.",
    img: "/assets/evenemang/lovbio-nelly-rapp/cover.webp",
    imgFit: "native",
    source:
      "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-09-22-lovbio-nelly-rapp---porten-till-underjorden",
  },
  {
    host: "Tuna Bio / Kultur Vallentuna",
    venue: "vallentuna-teater",
    title: "Bio Halvåtta: Arkipelag",
    date: "2026-10-29",
    addedDate: "2026-10-28",
    when: "Tor 29 okt · 19:30",
    time: "19:30 – 21:30",
    cat: "KULTUR",
    note: "Alex Schulmans regidebut på Vallentuna Teater. Tre pappor följer med på en skolresa som spårar ur. Biljetter via Nortic.",
    img: "/assets/evenemang/bio-halvatta-arkipelag/cover.webp",
    imgFit: "native",
    source:
      "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-09-22-bio-halvatta-arkipelag",
  },
  {
    host: "Jano / Vallentuna Teater",
    venue: "vallentuna-teater",
    title: "Jano — Johan Stengård Big Band",
    date: "2026-11-01",
    when: "Sön 1 nov · 18:30",
    time: "18:30",
    cat: "KULTUR",
    note: "Johan Stengård Big Band på Vallentuna Teater — Jano-konsert. Café från 17:30. Biljetter via Nortic eller biblioteket.",
    img: "/assets/evenemang/jano-johan-stengard/cover.webp",
    source: "https://www.nortic.se/ticket/show/344862",
  },
  {
    host: "Kultur Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "Kulturlunch: Washoku med Yukiko Duke",
    date: "2026-11-04",
    addedDate: "2026-10-28",
    when: "Ons 4 nov · 12–13",
    time: "12:00 – 13:00",
    cat: "KULTUR",
    note: "Yukiko Duke berättar om washoku, den traditionella japanska maten, och hur den speglar Japans historia. Kulturrummet, Vallentuna Kulturhus.",
    img: "/assets/evenemang/kulturlunch-washoku/cover.webp",
    imgFit: "native",
    source: "https://www.vallentuna.info/event/kulturlunch-washoku-den-traditionella-japanska-mat-20261104",
  },
  {
    host: "Vallentuna Hembygdsförening / Kultur Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "Hembygdstorsdag — Flygande tunnan",
    date: "2026-11-05",
    addedDate: "2026-10-28",
    when: "Tor 5 nov · 19–20",
    time: "19:00 – 20:00",
    cat: "KULTUR",
    note: "Lennart Berns berättar om SAAB:s flygplan 29, Flygande tunnan. Kulturrummet, Vallentuna Kulturhus. Fri entré, ingen anmälan.",
    img: "/assets/evenemang/hembygdstorsdag-flygande-tunnan/cover.webp",
    source: "https://www.hembygd.se/vallentuna/activities/57330",
  },
  {
    host: "Bara man Vill / Angarns Bio",
    venue: "angarn",
    title: "Inspirationsdag om det här med Livet!",
    date: "2026-11-07",
    addedDate: "2026-09-25",
    when: "Lör 7 nov · 10–15",
    time: "10:00 – 15:00",
    cat: "KULTUR",
    note: "Föreläsningar, samtal och reflektioner om livets ups and downs — gemenskap, igenkänning och skratt. Anmälan senast 5 oktober.",
    img: "/assets/evenemang/inspirationsdag-angarns-bio/cover.webp",
    source: "https://baramanvill.se/vara_nyfiken_angarn/",
  },
  {
    host: "Åbybergskyrkan / Kultur Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "Samtal i samtiden: Hopp!",
    date: "2026-11-10",
    addedDate: "2026-10-12",
    when: "Tis 10 nov · 19–20",
    time: "19:00 – 20:00",
    cat: "KULTUR",
    note: "Per Wirtén samtalar utifrån boken Hopp – Mot frihetens fiender. Kulturrummet, Vallentuna Kulturhus. Arrangörer: Åbybergskyrkan, Kultur Vallentuna, Bilda och Bibliotek Vallentuna.",
    img: "/assets/evenemang/samtal-i-samtiden-hopp/cover.webp",
    source:
      "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-09-22-samtal-i-samtiden-hopp",
  },
  {
    host: "Jano / Vallentuna Teater",
    venue: "vallentuna-teater",
    title: "Jano — Miriam Aida",
    date: "2026-11-15",
    when: "Sön 15 nov · 18:30",
    time: "18:30",
    cat: "KULTUR",
    note: "Miriam Aida — Loving the Hero — hos Jano på Vallentuna Teater. Café från 17:30. Biljetter via Nortic eller biblioteket.",
    img: "/assets/evenemang/jano-miriam-aida/cover.webp",
    source: "https://www.nortic.se/ticket/show/344915",
  },
  {
    host: "Orkesta Bygdegård Lindholmen",
    venue: "orkesta-bygdegard",
    title: "Filmvisning: Shrek",
    date: "2026-11-19",
    addedDate: "2026-10-28",
    when: "Tor 19 nov · 17–19",
    time: "17:00 – 19:00",
    cat: "KULTUR",
    kids: true,
    note: "Orkesta hembygdsförening visar den animerade filmen från 2001. Biljett 50 kr. Kiosk med korv, popcorn och dryck. Lindholmsvägen 245.",
    img: "/assets/evenemang/filmvisning-shrek/cover.webp",
    source: "https://www.orkestahembygd.se/event/filmvisning",
  },
  {
    host: "Tuna Bio / Kultur Vallentuna",
    venue: "vallentuna-teater",
    title: "Bio Halvåtta: Jävla karlar",
    date: "2026-11-19",
    addedDate: "2026-10-28",
    when: "Tor 19 nov · 19:30",
    time: "19:30",
    cat: "KULTUR",
    note: "Uppväxtfilm på Vallentuna Teater, regi Jens Sjögren efter Andrev Waldens roman. Biljetter från 120 kr via Nortic.",
    img: "/assets/evenemang/bio-halvatta-javla-karlar/cover.webp",
    source: "https://nortic.se/ticket/event/85724",
  },
  {
    host: "Kultur Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "barnKUL: Hoppsan! med Teater Pero",
    date: "2026-11-21",
    addedDate: "2026-10-28",
    when: "Lör 21 nov · 11:00",
    time: "11:00 – 11:40",
    cat: "KULTUR",
    kids: true,
    note: "Familjeföreställning från 4 år med komik och musik, Teater Pero. Kulturrummet, Vallentuna Kulturhus.",
    img: "/assets/evenemang/barnkul-hoppsan/cover.webp",
    imgFit: "native",
    source: "https://www.vallentuna.info/event/barnkul-hoppsan-med-teater-pero-20261121",
  },
  {
    host: "The Family Jukebox / Vallentuna Teater",
    venue: "vallentuna-teater",
    title: "The Family Jukebox – Varieté",
    date: "2026-11-21",
    addedDate: "2026-10-28",
    when: "Lör 21 nov · 19–21:30",
    time: "19:00 – 21:30",
    cat: "KULTUR",
    note: "Varieté som börjar i 1900-talets Oslo och landar i Telemark och på en kyrkogård i Vallentuna socken. Biljetter från 220 kr.",
    img: "/assets/evenemang/family-jukebox-variete/cover.webp",
    source: "https://nortic.se/ticket/event/85768",
  },
  {
    host: "Orkesta Bygdegård Lindholmen",
    venue: "orkesta-bygdegard",
    title: "Barnteater: Den fula ankungen",
    date: "2026-11-22",
    addedDate: "2026-10-28",
    when: "Sön 22 nov · 14:00",
    time: "14:00 – 14:30",
    cat: "KULTUR",
    kids: true,
    note: "Dramalek och dockteater för barn 3–6 år i vuxet sällskap. Entré 50 kr. Orkesta hembygdsförening, Lindholmsvägen 245.",
    img: "/assets/evenemang/barnteater-den-fula-ankungen/cover.webp",
    imgFit: "native",
    source: "https://www.orkestahembygd.se/event/barnteater-bockarna-bruse-pagta",
  },
  {
    host: "Vallentuna församling",
    venue: "vallentuna-kyrka",
    title: "Faurés Requiem",
    date: "2026-11-22",
    addedDate: "2026-11-17",
    when: "Sön 22 nov · 18:00",
    time: "18:00",
    cat: "KULTUR",
    note: "Damkören Vocales framför Faurés Requiem i Vallentuna kyrka med Susanne Francett (sopran), Christiane Höjlund (alt) och Sigvard Selinus (orgel och piano). Dirigent Stefan Fred. Fri entré.",
    img: "/assets/evenemang/faures-requiem/cover.webp",
    source: "https://www.svenskakyrkan.se/kalender?eventId=4dc1525b9c774fa6bfc2bc90d45d8719&webId=1374643",
  },
  {
    host: "Vallentuna Bluesförening / Kultur Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "Scenfredag – Lowdown Saints",
    date: "2026-11-27",
    addedDate: "2026-10-28",
    when: "Fre 27 nov · 19–21",
    time: "19:00 – 21:00",
    cat: "KULTUR",
    note: "Scenfredag med Lowdown Saints på Caféscenen i Vallentuna Kulturhus. Ordinarie biljett 200 kr, medlem 150 kr.",
    img: "/assets/evenemang/scenfredag-lowdown-saints/cover.webp",
    source: "https://nortic.se/ticket/show/353484",
  },
  {
    host: "Solgläntans kattpensionat och katthem",
    venue: "solglantan",
    title: "Solgläntans julmarknad",
    date: "2026-11-28",
    addedDate: "2026-11-11",
    when: "Lör 28 nov · 12–15",
    time: "12:00 – 15:00",
    cat: "MARKNAD",
    note: "Julmarknad hos kattpensionatet och katthemmet i Grävelsta. Butiken är öppen, lokala hantverkare finns på plats, och det serveras glögg. Man kan också hälsa på katterna.",
    img: "/assets/evenemang/solglantans-julmarknad/cover.webp",
    source: "https://vallentunakattcenter.se/",
  },
  {
    host: "Kårsta-Ekskogens Bygdegårdsförening",
    venue: "ekskogens-bygdegard",
    title: "Julmarknad på Bygdegården i Ekskogen",
    date: "2026-11-28",
    addedDate: "2026-11-17",
    when: "Lör 28 nov · 11–14:30",
    time: "11:00 – 14:30",
    cat: "MARKNAD",
    note: "Traditionell julmarknad i bygdegården med kransar, ljus, julblommor, hembakat, honung och julgodis från lokala utställare. Tomten kommer kl. 12–13, och det finns julfika, lotteri, tipsrunda för barn och musikanter.",
    img: "/assets/evenemang/julmarknad-ekskogen/cover.webp",
    imgFit: "native",
    source: "https://bygdegarden.nu/evenemang/julmarknad-pa-bygdegarden",
  },
  {
    host: "Össeby församling och Össeby hembygdsförening",
    venue: "vada-kyrka",
    title: "En stunds musik i Vada kyrka",
    date: "2026-11-28",
    addedDate: "2026-11-17",
    when: "Lör 28 nov · 15:00",
    time: "15:00",
    cat: "KULTUR",
    note: "Tango, jazz och klassiskt med Maija Staff (sång), Inger Nordebo-Dahlkvist (piano och orgel) och Jan Dahlkvist (kontrabas). Fri entré.",
    img: "/assets/evenemang/en-stunds-musik-vada/cover.webp",
    source: "https://www.svenskakyrkan.se/osseby/hostens-konsertprogram",
  },
  {
    host: "Kultur Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "barnKUL Sagoyoga",
    date: "2026-11-28",
    addedDate: "2026-11-25",
    when: "Lör 28 nov · 11–11:45",
    time: "11:00 – 11:45",
    cat: "KULTUR",
    kids: true,
    note: "Sagoyoga för barn 3–7 år och medföljande vuxen i Kulturrummet, Vallentuna Kulturhus. Julia Fredäng blandar rörelse, andning och avslappning med högläsning. Gratis, ingen förbokning.",
    img: "/assets/evenemang/barnkul-sagoyoga/cover.webp",
    imgFit: "native",
    source: "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-11-18-barnkul-sagoyoga",
  },
  {
    host: "Jano / Vallentuna Teater",
    venue: "vallentuna-teater",
    title: "Jano — Vivian Buczek",
    date: "2026-11-29",
    when: "Sön 29 nov · 18:30",
    time: "18:30",
    cat: "KULTUR",
    note: "Vivian Buczek — Le Grand Michel — hos Jano på Vallentuna Teater. Café från 17:30. Biljetter via Nortic eller biblioteket.",
    img: "/assets/evenemang/jano-vivian-buczek/cover.webp",
    source: "https://www.nortic.se/ticket/show/344918",
  },
  {
    host: "Teater Bristol",
    venue: "vallentuna-kulturhus",
    title: "Saffransmysteriet",
    date: "2026-11-29",
    addedDate: "2026-10-28",
    when: "Sön 29 nov · 13:00",
    time: "13:00 – 13:45",
    cat: "KULTUR",
    kids: true,
    note: "Familjeföreställning med LasseMajas detektivbyrå i Vallentuna Kulturhus, från 4 år. Saffranet är stulet inför jul. Arrangör Teater Bristol. Biljett 195 kr.",
    img: "/assets/evenemang/saffransmysteriet/cover.webp",
    source: "https://www.mynewsdesk.com/se/teater-bristol/events/saffransmysteriet-vallentuna-111121",
  },
  {
    host: "Hemmaplan Media / Vallentuna Centrum",
    venue: "tuna-torg",
    title: "Vallentuna Höstmarknad",
    date: "2026-09-19",
    addedDate: "2026-08-18",
    when: "Lör 19 sep · 11–15",
    time: "11:00 – 15:00",
    cat: "MARKNAD",
    note: "Säsongens skörd, lokala företag och höstmys på Tuna Torg. Arrangeras av Hemmaplan Media i samarbete med Vallentuna Centrum och Fastpartner.",
    img: "/assets/evenemang/vallentuna-hostmarknad/cover.webp",
    source: "https://hemmaplanmedia.se/event",
  },
  {
    host: "Konstrundan Täby Vallentuna",
    venue: "konstrundan",
    title: "Konstrundan — öppna ateljéer",
    date: "2026-09-12",
    endDate: "2026-09-13",
    addedDate: "2026-08-10",
    when: "Lör–sön 12–13 sep · 11–17",
    time: "11:00 – 17:00",
    cat: "KULTUR",
    note: "Öppna ateljéer under Konstrundan Täby Vallentuna — se hela programmet och öppettider på konstrundans webb.",
    img: "/assets/evenemang/konstrundan-opna-ateljeer/cover.webp",
    source: "https://tabyvallentunakonstrunda.se/",
  },
  {
    host: "Tuna Bio / Kultur Vallentuna",
    venue: "vallentuna-teater",
    title: "Bio Halvåtta",
    date: "2026-09-17",
    addedDate: "2026-08-10",
    when: "Tor 17 sep · 19:30",
    time: "19:30 – 21:30",
    cat: "KULTUR",
    note: "Bio på hemmaplan i Vallentuna Teater — ny biofilm var tredje torsdag. Biljetter 120 kr. Filmsättning publiceras när den är klar.",
    img: "/assets/evenemang/bio-halvatta/cover.webp",
    source: "https://www.vallentuna.se/evenemang-och-upplevelser/evenemangskalender/2026/09/bio-halvatta/",
  },
  {
    host: "Vadom / Kultur Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "Musik i handlingstider",
    date: "2026-09-19",
    addedDate: "2026-08-10",
    when: "Lör 19 sep · 13–14",
    time: "13:00 – 14:00",
    cat: "KULTUR",
    note: "Folkmusik med Vadom på Caféscenen i Vallentuna Kulturhus — en paus i lördagshandeln. Arrangör: Vallentuna dans- och musikförening (Vadom).",
    img: "/assets/evenemang/musik-i-handlingstider/cover.webp",
    source: "https://www.vallentuna.se/evenemang-och-upplevelser/evenemangskalender/2026/09/musik-i-handlingstider/",
  },
  {
    host: "Vallentuna kommun",
    venue: "vallentuna-kommun",
    title: "Beredskapsveckan",
    date: "2026-09-21",
    endDate: "2026-09-27",
    when: "21–27 sep",
    time: "Vecka",
    cat: "KULTUR",
    note: "Kommunens beredskapsvecka (tema: du är en del av Sveriges totalförsvar). Öppna punkter bl.a. medborgardialoger och Tryggare Vallentuna-dagen — se programmet.",
    img: "/assets/evenemang/beredskapsveckan/cover.webp",
    source: "https://www.vallentuna.se/evenemang-och-upplevelser/beredskapsveckan/",
  },
  {
    host: "Kårsta bibliotek",
    venue: "karsta-bibliotek",
    title: "Medborgardialog — Kårsta",
    date: "2026-09-23",
    when: "Ons 23 sep · 15–17",
    time: "15:00 – 17:00",
    cat: "KULTUR",
    note: "Medborgardialog om beredskap med kommunens medarbetare på Kårsta bibliotek (under Beredskapsveckan).",
    img: "/assets/evenemang/beredskapsveckan/cover.webp",
    source: "https://www.vallentuna.se/evenemang-och-upplevelser/beredskapsveckan/",
  },
  {
    host: "Karby bibliotek",
    venue: "karby-bibliotek",
    title: "Medborgardialog — Karby",
    date: "2026-09-24",
    when: "Tor 24 sep · 15–17",
    time: "15:00 – 17:00",
    cat: "KULTUR",
    note: "Medborgardialog om beredskap med kommunens medarbetare på Karby bibliotek (under Beredskapsveckan).",
    img: "/assets/evenemang/beredskapsveckan/cover.webp",
    source: "https://www.vallentuna.se/evenemang-och-upplevelser/beredskapsveckan/",
  },
  {
    host: "Vallentuna kommun",
    venue: "tuna-torg",
    title: "Tryggare Vallentuna-dagen",
    date: "2026-09-26",
    when: "Lör 26 sep · 11–15",
    time: "11:00 – 15:00",
    cat: "KULTUR",
    note: "Familjedag på Tuna Torg med lokala organisationer, polis och brandförsvar — avslutning på Beredskapsveckan.",
    img: "/assets/evenemang/beredskapsveckan/cover.webp",
    source: "https://www.vallentuna.se/evenemang-och-upplevelser/beredskapsveckan/",
  },
  {
    host: "Klockarborgs Vänner / Kultur Vallentuna",
    venue: "karby-bibliotek",
    title: "Vernissage: Söderbergarna på Klockarborg",
    date: "2026-11-29",
    addedDate: "2026-11-25",
    when: "Sön 29 nov · 13–14",
    time: "13:00 – 14:00",
    cat: "KULTUR",
    note: "Vernissage för Klockarborgs Vänners 30-årsutställning i KUBen, Karby bibliotek, om familjen Söderberg som bodde på Klockarborg i Lilla Garn i 100 år. Invigningstal kl. 13. Utställningen visas till och med 31 januari 2027.",
    img: "/assets/evenemang/klockarborg-vernissage/cover.webp",
    imgFit: "native",
    source: "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-11-25-vernissage-soderbergarna-pa-klockarborg",
  },
  {
    host: "Basic Big Band / Kultur Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "JazzOnsdag med Basic Big Band",
    date: "2026-12-02",
    addedDate: "2026-11-25",
    when: "Ons 2 dec · 19:30–20:30",
    time: "19:30 – 20:30",
    cat: "KULTUR",
    note: "Storbandsjazz på Caféscenen i Vallentuna Kulturhus med Basic Big Band och sångerskan Cecilia Franzén. Fri entré.",
    img: "/assets/evenemang/jazzonsdag-basic-big-band/cover.webp",
    imgFit: "native",
    source: "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-09-22-jazzonsdag/2026-12-02",
  },
  {
    host: "Vallentuna Hembygdsförening / Kultur Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "Hembygdstorsdag — Vallentuna på 60-talet",
    date: "2026-12-03",
    addedDate: "2026-10-28",
    when: "Tor 3 dec · 18:30",
    time: "18:30 – 20:00",
    cat: "KULTUR",
    note: "Bengt Rundqvist presenterar sin bok om Vallentuna på 60-talet. Eight Balls of Fire spelar från 18:30, föredraget börjar 19:00. Kulturrummet. Fri entré.",
    img: "/assets/evenemang/hembygdstorsdag-60-talet/cover.webp",
    imgFit: "native",
    source: "https://www.hembygd.se/vallentuna/activities/57331",
  },
  {
    host: "Saga Bio / Kårsta-Ekskogens bygdegård",
    venue: "ekskogens-bygdegard",
    title: "Saga Bio: Arne goes to space",
    date: "2026-12-03",
    addedDate: "2026-11-29",
    when: "Tor 3 dec · 18–20",
    time: "18:00 – 20:00",
    cat: "KULTUR",
    note: "Bio i bygdegården i Ekskogen: bröderna Arne och Stefan i norrländska Brobyn får en utomjording som inneboende. 120 kr, boka plats och betala på plats med Swish eller kontant.",
    img: "/assets/evenemang/saga-bio-arne-goes-to-space/cover.webp",
    source: "https://bygdegarden.nu/evenemang/arne-goes-to-space-kopia",
  },
  {
    host: "Hökeriet",
    venue: "hokeriet",
    title: "Jul på Granby gård – julbord på Hökeriet",
    date: "2026-12-03",
    endDate: "2026-12-18",
    addedDate: "2026-11-29",
    when: "Tor–lör 3–18 dec",
    time: "Sittningar 13–15 och 17–19",
    cat: "MAT",
    note: "Julbord på Hökeriet, Orkesta Granby Gård, med välkomstglögg i växthuset. Bokningsbara sittningar torsdag till lördag 3–18 december, för sällskap upp till 30 personer. Från 495 kr/person.",
    source: "https://hokeriet.understory.io/sv",
  },
  {
    host: "Ung Fritid, Vallentuna kommun",
    venue: "fritidsgarden-mega",
    title: "Julmarknad på fritidsgården Mega",
    date: "2026-12-04",
    addedDate: "2026-11-29",
    when: "Fre 4 dec · 16–20",
    time: "16:00 – 20:00",
    cat: "MARKNAD",
    kids: true,
    note: "Julmarknad för barn, ungdomar och familjer på fritidsgården Mega: musik, julaktiviteter, loppis, försäljning till klasskassor, varm choklad, glögg, lussebullar och brända mandlar. Därefter julmys för ungdomar med Open Mic.",
    img: "/assets/evenemang/julmarknad-mega/cover.webp",
    imgFit: "native",
    source: "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-11-27-julmarknad-fritidsgarden-mega",
  },
  {
    host: "Össeby församling",
    venue: "karsta-kyrka",
    title: "Julkonsert med Össeby Gospel",
    date: "2026-12-05",
    addedDate: "2026-11-17",
    when: "Lör 5 dec · 15–16",
    time: "15:00 – 16:00",
    cat: "KULTUR",
    note: "Össeby Gospel under ledning av Evelina Gard sjunger in julen i Kårsta kyrka. Fri entré.",
    img: "/assets/evenemang/julkonsert-osseby-gospel/cover.webp",
    source: "https://www.svenskakyrkan.se/kalender?eventId=4e28463e98c34a47952720c257bdba8d",
  },
  {
    host: "Kultur Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "BarnKUL film: En apkul jul",
    date: "2026-12-05",
    addedDate: "2026-11-25",
    when: "Lör 5 dec · 11–12",
    time: "11:00 – 12:00",
    cat: "KULTUR",
    kids: true,
    note: "Barnfilm i Kulturrummet, Vallentuna Kulturhus: Nicke Nyfiken och Mannen med den gula hatten räknar ner till julafton. Animerad, svenskt tal, 58 minuter. Gratis, inga biljetter.",
    img: "/assets/evenemang/barnkul-film-apkul-jul/cover.webp",
    imgFit: "native",
    source: "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-10-20-barnkul-film-en-apkul-jul",
  },
  {
    host: "Bibliotek Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "Om en ö i en sjö – bokprat med Gunilla Blomé",
    date: "2026-12-05",
    addedDate: "2026-11-25",
    when: "Lör 5 dec · 14–15",
    time: "14:00 – 15:00",
    cat: "KULTUR",
    note: "Bokprat på biblioteket i Vallentuna Kulturhus. Gunilla Blomé berättar, med lite musik, ur sin nya bok om Vinön i Hjälmaren på 1940- och 50-talen.",
    img: "/assets/evenemang/bokprat-vinon/cover.webp",
    imgFit: "native",
    source: "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-11-17-om-en-o-i-en-sjo",
  },
  {
    host: "Tuna Bio / Kultur Vallentuna",
    venue: "vallentuna-teater",
    title: "Live på bio: Simson och Delila",
    date: "2026-12-05",
    addedDate: "2026-11-25",
    when: "Lör 5 dec · 18–22",
    time: "18:00 – 22:00",
    cat: "KULTUR",
    note: "Metropolitanoperans Simson och Delila av Saint-Saëns direktsänd på Vallentuna Teater, med Aigul Akhmetshina och Clay Hilley. Cirka 3 timmar 54 minuter med två pauser. Biljetter via Nortic.",
    img: "/assets/evenemang/live-pa-bio-simson-och-delila/cover.webp",
    imgFit: "native",
    source: "https://nortic.se/ticket/event/85592",
  },
  {
    host: "Orkesta hembygdsförening",
    venue: "orkesta-bygdegard",
    title: "Julpyssel i Orkesta bygdegård",
    date: "2026-12-05",
    addedDate: "2026-11-29",
    when: "Lör 5 dec · 10–14:30",
    time: "10:00 – 14:30",
    cat: "KULTUR",
    kids: true,
    note: "Julpyssel för barn i Orkesta bygdegård, Lindholmen: kl. 10–12 för 3–6 år och 12.30–14.30 från 7 år. Våfflor och dryck till försäljning. 50 kr för medlemmar, 100 kr för övriga.",
    source: "https://www.orkestahembygd.se/event/julpyssel-1",
  },
  {
    host: "Orkesta Bygdegård Lindholmen",
    venue: "orkesta-bygdegard",
    title: "Julmarknad i Lindholmen",
    date: "2026-12-06",
    when: "Sön 6 dec · 11–15",
    time: "11:00 – 15:00",
    cat: "MARKNAD",
    note: "Julmarknad i bygdegården med hantverk, lokala smaker, fika och (enligt arrangören) ponnyridning. Utställare bokar bord via julmarknad@orkestahembygd.se.",
    img: "/assets/evenemang/julmarknad-lindholmen/cover.webp",
    source: "https://www.orkestahembygd.se/event",
  },
  {
    host: "Vallentuna församling",
    venue: "vallentuna-kyrka",
    title: "Julkonsert med Vallentuna Gospel och Young Voices",
    date: "2026-12-06",
    addedDate: "2026-11-17",
    when: "Sön 6 dec · 19–20",
    time: "19:00 – 20:00",
    cat: "KULTUR",
    note: "Vallentuna Gospel och Young Voices under ledning av Anders Henriksson, med kompgrupp och stråkensemble, i Vallentuna kyrka. Entré 50 kr, biljetter via Nortic från 23 november.",
    img: "/assets/evenemang/julkonsert-vallentuna-gospel/cover.webp",
    source: "https://www.svenskakyrkan.se/kalender?eventId=71eb9730e0364652a2a6612832c547cf",
  },
  {
    host: "Saga Bio / Kårsta-Ekskogens bygdegård",
    venue: "ekskogens-bygdegard",
    title: "Saga Bio: Jönssonligan och Wall Enberg",
    date: "2026-12-06",
    addedDate: "2026-11-29",
    when: "Sön 6 dec · 18–20",
    time: "18:00 – 20:00",
    cat: "KULTUR",
    note: "Bio i bygdegården i Ekskogen: Jönssonligan ska stjäla Wall Enbergs konstverk ur hans Franz Jäger-valv. 120 kr, boka plats och betala på plats med Swish eller kontant.",
    img: "/assets/evenemang/saga-bio-jonssonligan/cover.webp",
    source: "https://bygdegarden.nu/evenemang/jonssonligan-wall-enberg",
  },
  {
    host: "Tuna Bio / Kultur Vallentuna",
    venue: "vallentuna-teater",
    title: "Bio Halvåtta: Wild Horse Nine",
    date: "2026-12-10",
    addedDate: "2026-10-28",
    when: "Tor 10 dec · 19:30",
    time: "19:30",
    cat: "KULTUR",
    note: "Dramakomedi av Martin McDonagh på Vallentuna Teater, under militärkuppen i Chile 1973. Biljetter från 120 kr via Nortic.",
    img: "/assets/evenemang/bio-halvatta-wild-horse-nine/cover.webp",
    source: "https://nortic.se/ticket/event/85726",
  },
  {
    host: "Saga Bio / Kårsta-Ekskogens bygdegård",
    venue: "ekskogens-bygdegard",
    title: "Cafébio: Jönssonligan och Wall Enberg",
    date: "2026-12-10",
    addedDate: "2026-11-29",
    when: "Tor 10 dec · 13–15",
    time: "13:00 – 15:00",
    cat: "KULTUR",
    note: "Eftermiddagsbio i bygdegården i Ekskogen med Jönssonligans nya kupp. 80 kr, boka plats och betala på plats med Swish eller kontant.",
    img: "/assets/evenemang/saga-bio-jonssonligan/cover.webp",
    source: "https://bygdegarden.nu/evenemang/jonssonligan-wall-enberg-kopia",
  },
  {
    host: "Vallentuna Kulturskola / Vallentuna församling",
    venue: "vallentuna-kyrka",
    title: "Luciakonsert med Vallentuna Kulturskola",
    date: "2026-12-11",
    addedDate: "2026-11-25",
    when: "Fre 11 dec · 18:00 och 19:30",
    time: "18:00 – 20:30",
    cat: "KULTUR",
    kids: true,
    note: "Två luciakonserter i Vallentuna kyrka med kulturskolans elever i sång, dans och musik, kl. 18.00 och 19.30. Fribiljetter via Nortic från 1 december kl. 10.",
    img: "/assets/evenemang/luciakonsert-kulturskolan/cover.webp",
    imgFit: "native",
    source: "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-11-20-luciakonsert-i-vallentuna-kyrka",
  },
  {
    host: "Hemmaplan Media / Vallentuna Centrum",
    venue: "tuna-torg",
    title: "Vallentuna Julmarknad",
    date: "2026-12-12",
    addedDate: "2026-08-18",
    when: "Lör 12 dec · 11–15",
    time: "11:00 – 15:00",
    cat: "MARKNAD",
    note: "Julstämning på Tuna Torg & Torgpassagen — glögg, hantverk och lokala delikatesser. Arrangeras av Hemmaplan Media i samarbete med Vallentuna Centrum och Fastpartner.",
    img: "/assets/evenemang/julmarknad-centrum/cover.webp",
    source: "https://hemmaplanmedia.se/event",
  },
  {
    host: "Össeby församling",
    venue: "karsta-kyrka",
    title: "Julkonsert med Vallentuna Blåsorkester",
    date: "2026-12-12",
    addedDate: "2026-11-17",
    when: "Lör 12 dec · 15–16",
    time: "15:00 – 16:00",
    cat: "KULTUR",
    note: "Vallentuna Blåsorkester under ledning av musiklärare från Vallentuna Kulturskola spelar i Kårsta kyrka. Fri entré.",
    img: "/assets/evenemang/julkonsert-blasorkester/cover.webp",
    source: "https://www.svenskakyrkan.se/kalender?eventId=ecf996314b47497dbb94dcce3922b720",
  },
  {
    host: "Kultur Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "barnKUL Julpyssel",
    date: "2026-12-12",
    addedDate: "2026-11-25",
    when: "Lör 12 dec · 11–14",
    time: "11:00 – 14:00",
    cat: "KULTUR",
    kids: true,
    note: "Traditionellt julpyssel för hela familjen i Kreativa verkstaden, Vallentuna Kulturhus. Tre pass: kl. 11, 12 och 13. Drop-in, begränsat antal platser. Gratis.",
    img: "/assets/evenemang/barnkul-julpyssel/cover.webp",
    imgFit: "native",
    source: "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-10-21-barnkul-julpyssel",
  },
  {
    host: "Vallentunakören Cantaton",
    venue: "vallentuna-kyrka",
    title: "Julkonsert med Cantaton och Fortissimo",
    date: "2026-12-14",
    addedDate: "2026-11-17",
    when: "Mån 14 dec · 19–20",
    time: "19:00 – 20:00",
    cat: "KULTUR",
    note: "Vallentunakören Cantaton och Stockholmskören Fortissimo i Vallentuna kyrka, med Petter Almén (piano), Elias Dalenbring (bas) och Edvin Grahn (trummor). Entré 100 kr via Swish, student, pensionär och barn 50 kr.",
    img: "/assets/evenemang/julkonsert-cantaton/cover.webp",
    source: "https://www.svenskakyrkan.se/kalender?eventId=3300e5894b0843af8dd73d9986c329cf",
  },
  {
    host: "Össeby församling",
    venue: "karsta-kyrka",
    title: "Julkonsert med Össeby kyrkokör",
    date: "2026-12-19",
    addedDate: "2026-10-28",
    when: "Lör 19 dec · 18–19",
    time: "18:00 – 19:00",
    cat: "KULTUR",
    note: "Össeby kyrkokörs årliga julkonsert i Kårsta kyrka. Fri entré.",
    img: "/assets/evenemang/julkonsert-osseby/cover.webp",
    imgFit: "native",
    source: "https://www.vallentuna.info/event/julkonsert-med-osseby-kyrkokor-20261219",
  },
  {
    host: "Orkesta hembygdsförening",
    venue: "orkesta-bygdegard",
    title: "Julklappsinslagning med julmys",
    date: "2026-12-21",
    addedDate: "2026-11-29",
    when: "Mån 21 dec · 18–21",
    time: "18:00 – 21:00",
    cat: "KULTUR",
    note: "Ta med julklapparna till Orkesta bygdegård och slå in dem med inspiration på plats. För vuxna; fika, inslagspapper och snören ingår. 80 kr.",
    source: "https://www.orkestahembygd.se/event/paketinslagning",
  },
  {
    host: "Tuna Bio / Kultur Vallentuna",
    venue: "vallentuna-teater",
    title: "Juldagsbio: Jönssonligan och Wall Enberg",
    date: "2026-12-25",
    addedDate: "2026-11-25",
    when: "Fre 25 dec · 15–16:30",
    time: "15:00 – 16:30",
    cat: "KULTUR",
    kids: true,
    note: "Juldagsbio på Vallentuna Teater: Jönssonligan ska stjäla Wall Enbergs konstverk. Robert Gustafsson, Jonas Karlsson och Anders Jansson. Från 7 år, 92 minuter. 90 kr via Nortic eller bibliotekskassan.",
    img: "/assets/evenemang/juldagsbio-jonssonligan/cover.webp",
    imgFit: "native",
    source: "https://nortic.se/ticket/event/85729",
  },
  {
    host: "Tuna Bio / Kultur Vallentuna",
    venue: "vallentuna-teater",
    title: "Bio Halvåtta: Färskt vatten till blommorna",
    date: "2026-12-25",
    addedDate: "2026-11-25",
    when: "Fre 25 dec · 19:30",
    time: "19:30",
    cat: "KULTUR",
    note: "Bio Halvåtta på Vallentuna Teater: Jean-Pierre Jeunets filmatisering av romanen om kyrkogårdsvaktmästaren Violette. Franskt tal, 135 minuter. 120 kr via Nortic eller bibliotekskassan.",
    img: "/assets/evenemang/bio-halvatta-farskt-vatten/cover.webp",
    imgFit: "native",
    source: "https://nortic.se/ticket/event/85727",
  },
  {
    host: "Vallentuna Bluesförening",
    venue: "vallentuna-teater",
    title: "Mellandagsblues 2026",
    date: "2026-12-27",
    addedDate: "2026-10-28",
    when: "Sön 27 dec · 19–23",
    time: "19:00 – 23:00",
    cat: "KULTUR",
    note: "Bluesfest på Vallentuna Teater med Bluetonics, BB King Tribute, Bill Öhrström, Kenny Håkansson och Mikael Rickfors. Biljetter från 350 kr.",
    img: "/assets/evenemang/mellandagsblues/cover.webp",
    source: "https://nortic.se/ticket/event/86685",
  },
  {
    host: "Bibliotek Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "Speläventyrsworkshop",
    date: "2026-12-29",
    addedDate: "2026-11-25",
    when: "Tis 29 dec · 13–15",
    time: "13:00 – 15:00",
    cat: "KULTUR",
    kids: true,
    note: "Jullovsworkshop för 10–19 år i Vallentuna Kulturhus: skriv en berättelse där läsaren väljer vad som händer. Anmälan till biblioteket senast 28 december.",
    img: "/assets/evenemang/spelaventyrsworkshop/cover.webp",
    imgFit: "native",
    source: "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-11-18-spelaventyrsworkshop",
  },
  {
    host: "Kultur Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "Lovfilm: Zootropolis 2",
    date: "2026-12-29",
    addedDate: "2026-11-25",
    when: "Tis 29 dec · 14–15:50",
    time: "14:00 – 15:50",
    cat: "KULTUR",
    kids: true,
    note: "Gratis lovfilm i Kulturrummet, Vallentuna Kulturhus: Disneys Zootropolis 2, där Judy Hopps och Nick Wilde jagar en mystisk reptil.",
    img: "/assets/evenemang/lovfilm-zootropolis-2/cover.webp",
    imgFit: "native",
    source: "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-09-23-lovfilm-zootropolis-2",
  },
  {
    host: "Saga Bio / Kårsta-Ekskogens bygdegård",
    venue: "ekskogens-bygdegard",
    title: "Saga Bio: Hösten med Göran",
    date: "2027-01-03",
    addedDate: "2027-01-01",
    when: "Sön 3 jan · 18–20",
    time: "18:00 – 20:00",
    cat: "KULTUR",
    note: "Bio i bygdegården i Ekskogen: nybakade naprapaten Göran får USA:s president på behandlingsbänken. Med Peter Magnusson och David Hellenius. 120 kr, boka plats och betala på plats med Swish eller kontant.",
    img: "/assets/evenemang/saga-bio-hosten-med-goran/cover.webp",
    source: "https://bygdegarden.nu/evenemang/hosten-med-goran-kopia",
  },
  {
    host: "Vallentuna Folkdansförening / Kultur Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "barnKUL Julgransplundring",
    date: "2027-01-09",
    addedDate: "2026-12-20",
    when: "Lör 9 jan · 11–11:45",
    time: "11:00 – 11:45",
    cat: "KULTUR",
    kids: true,
    note: "Sjung och dansa ut julen med hela familjen i Vallentuna Kulturhus, tillsammans med Vallentuna Folkdansförening. Gratis, ingen föranmälan.",
    img: "/assets/evenemang/barnkul-julgransplundring/cover.webp",
    imgFit: "native",
    source: "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-12-18-barnkul-julgransplundring",
  },
  {
    host: "Kultur Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "barnKUL Knattebio: Jumpers Operation Bäver",
    date: "2027-01-16",
    addedDate: "2026-12-20",
    when: "Lör 16 jan · 11–12:45",
    time: "11:00 – 12:45",
    cat: "KULTUR",
    kids: true,
    note: "Knattebio i Vallentuna Kulturhus: den animerade sci-fi-komedin Jumpers Operation Bäver, där djurvännen Mabel för över sitt medvetande till en robotbäver. Gratis, ingen förbokning.",
    img: "/assets/evenemang/barnkul-jumpers-operation-baver/cover.webp",
    imgFit: "native",
    source: "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-12-18-barnkul-jumpers-operation-baver",
  },
  {
    host: "Saga Bio / Kårsta-Ekskogens bygdegård",
    venue: "ekskogens-bygdegard",
    title: "Saga Bio: Färskt vatten åt blommorna",
    date: "2027-01-17",
    addedDate: "2027-01-01",
    when: "Sön 17 jan · 18–21",
    time: "18:00 – 21:00",
    cat: "KULTUR",
    note: "Bio i bygdegården i Ekskogen: kyrkogårdsvaktmästaren Violette i Bourgogne tvingas möta sitt förflutna. Efter den bästsäljande romanen. 120 kr, boka plats och betala på plats med Swish eller kontant.",
    img: "/assets/evenemang/saga-bio-farskt-vatten-at-blommorna/cover.webp",
    source: "https://bygdegarden.nu/evenemang/farskt-vatten-at-blommorna",
  },
  {
    host: "Orkesta Bygdegård Lindholmen",
    venue: "orkesta-bygdegard",
    title: "Brädspelskväll i Orkesta",
    date: "2027-01-20",
    addedDate: "2027-01-01",
    when: "Ons 20 jan · 18–21",
    time: "18:00 – 21:00",
    cat: "KULTUR",
    note: "Gratis brädspelskväll i Orkesta Bygdegård (Lindholmsvägen 245). Brett urval av spel för alla åldrar, för nybörjare och inbitna spelare.",
    img: "/assets/evenemang/bradspelskvall/cover.webp",
    source: "https://www.orkestahembygd.se/event/brdspelskvll-2-lyk84",
  },
  {
    host: "Aktiv Fritid / Vallentuna Kulturskola",
    venue: "vallentuna-teater",
    title: "Funkisfestivalen 2027 i Vallentuna",
    date: "2027-01-22",
    addedDate: "2026-11-25",
    when: "Fre 22 jan · 19–21",
    time: "19:00 – 21:00",
    cat: "KULTUR",
    note: "Vallentunas deltävling i Funkisfestivalen, melodifestivalen för personer över 15 år inom LSS, på Vallentuna Teater. Nio artister sjunger live med orkester. Fribiljetter i biblioteket från 9 januari.",
    img: "/assets/evenemang/funkisfestivalen/cover.webp",
    source: "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-11-11-funkisfestivalen-2027",
  },
  {
    host: "Tuna Bio / Kultur Vallentuna",
    venue: "vallentuna-teater",
    title: "Live på bio: Flickan från Vilda Västern",
    date: "2027-01-23",
    addedDate: "2026-11-25",
    when: "Lör 23 jan · 19–22:30",
    time: "19:00 – 22:30",
    cat: "KULTUR",
    note: "Puccinis opera direktsänd från Metropolitan till Vallentuna Teater, i Richard Jones nya uppsättning med Vida Miknevičiūtė som Minnie. Svensk text. 270 kr, under 26 år 205 kr.",
    img: "/assets/evenemang/live-pa-bio-flickan-fran-vilda-vastern/cover.webp",
    imgFit: "native",
    source: "https://nortic.se/ticket/event/85777",
  },
  {
    host: "Kultur Vallentuna / Studiefrämjandet",
    venue: "vallentuna-kulturhus",
    title: "Varje tugga är en måltid – Richard Tellström",
    date: "2027-01-24",
    addedDate: "2026-11-25",
    when: "Sön 24 jan · 14–15",
    time: "14:00 – 15:00",
    cat: "KULTUR",
    note: "Mathistorikern Richard Tellström tar publiken på en 800 år lång resa genom svensk matkultur, i Kulturrummet, Vallentuna Kulturhus. Fri entré.",
    img: "/assets/evenemang/varje-tugga-tellstrom/cover.webp",
    imgFit: "native",
    source: "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-10-21-varje-tugga-ar-en-maltid-med-richard-tellstrom",
  },
  {
    host: "Kultur Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "barnKUL Sagoyoga",
    date: "2027-01-30",
    addedDate: "2026-12-20",
    when: "Lör 30 jan · 11–11:40",
    time: "11:00 – 11:40",
    cat: "KULTUR",
    kids: true,
    note: "Familjeyoga med sagan som utgångspunkt för barn 3–7 år och medföljande vuxen, med Julia Fredäng. Gratis, ingen föranmälan.",
    img: "/assets/evenemang/barnkul-sagoyoga-jan/cover.webp",
    imgFit: "native",
    source: "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-12-15-barnkul-sagoyoga",
  },
  {
    host: "Kultur- och fritidsförvaltningen, Vallentuna kommun",
    venue: "navet-ballstaberg",
    title: "Invigning av NAVet i Bällstaberg",
    date: "2027-02-02",
    addedDate: "2026-12-27",
    when: "Tis 2 feb · 17–19",
    time: "17:00 – 19:00",
    cat: "KULTUR",
    kids: true,
    note: "Invigningsfest för nya mötesplatsen NAVet på Bällstabergs torg, med bandklippning, uppträdanden av kulturskolans elever, musik och prova-på-aktiviteter. Biblioteket och Ung & Aktiv fritid är på plats.",
    img: "/assets/evenemang/invigning-navet/cover.webp",
    imgFit: "native",
    source: "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-12-22-invigning-navet-i-ballstaberg",
  },
  {
    host: "Vallentuna Hembygdsförening / Kultur Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "Hembygdstorsdag — Hemberga, brunnen som försvann",
    date: "2027-02-04",
    addedDate: "2026-12-20",
    when: "Tor 4 feb · 19–20",
    time: "19:00 – 20:00",
    cat: "KULTUR",
    note: "Kväll i Kulturrummet, Vallentuna Kulturhus, om brunnslivet i början av 1900-talet och om Hemberga brunn i Täby kyrkby, med musik av Jan Thor. Fri entré, ingen anmälan.",
    img: "/assets/evenemang/hembygdstorsdag-hemberga/cover.webp",
    imgFit: "native",
    source: "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-12-16-hembygdstorsdag---hemberga---brunnen-som-forsvann",
  },
  {
    host: "Orkesta hembygdsförening",
    venue: "orkesta-bygdegard",
    title: "Murder mystery-kväll i Orkesta",
    date: "2027-02-05",
    addedDate: "2027-01-01",
    when: "Fre 5 feb · 19–22",
    time: "19:00 – 22:00",
    cat: "KULTUR",
    note: "Spelkväll med mordgåtor från Hidden Reality i Orkesta Bygdegård: granska vittnesförhör, obduktionsrapporter och ledtrådar och lös fallet tillsammans. Från 15 år. 150 kr (medlemmar 100 kr), anmälan senast 22 januari.",
    source: "https://www.orkestahembygd.se/event/murdermystery",
  },
  {
    host: "Jano / Vallentuna Teater",
    venue: "vallentuna-teater",
    title: "Jano — Mats och Morgan feat. Henrik Linder",
    date: "2027-02-07",
    addedDate: "2026-12-20",
    when: "Sön 7 feb · 18:30",
    time: "18:30",
    cat: "KULTUR",
    note: "Mats Öberg och Morgan Ågren, med basisten Henrik Linder från Dirty Loops, hos jazzklubben Jano på Vallentuna Teater. Jazz, fusion och progg. Biljetter via Nortic.",
    source: "https://www.nortic.se/ticket/event/90085",
  },
  {
    host: "Orkesta hembygdsförening",
    venue: "orkesta-bygdegard",
    title: "Orkestaloppet",
    date: "2027-02-14",
    addedDate: "2027-01-01",
    when: "Sön 14 feb · 11–13",
    time: "11:00 – 13:00",
    cat: "SPORT",
    kids: true,
    note: "Familjelopp i Orkesta: spring, jogga eller promenera en slinga på 2,2 km så många varv du vill. Medalj, dryck och tilltugg ingår. Vuxen 100 kr, barn 50 kr, familj 250 kr (medlemmar 200 kr).",
    source: "https://www.orkestahembygd.se/event/orkestaloppet",
  },
  {
    host: "Åbybergskyrkan / Kultur Vallentuna / Bilda / Bibliotek Vallentuna",
    venue: "vallentuna-kulturhus",
    title: "Fredens tid – samtal med Stig Fredrikson",
    date: "2027-02-17",
    addedDate: "2026-12-06",
    when: "Ons 17 feb · 19–20",
    time: "19:00 – 20:00",
    cat: "KULTUR",
    note: "Samtal i Samtiden i Kulturrummet, Vallentuna Kulturhus: utrikeskorrespondenten och Rysslandskännaren Stig Fredrikson om sin bok Fredens tid: det som formade mig.",
    img: "/assets/evenemang/fredens-tid-stig-fredrikson/cover.webp",
    imgFit: "native",
    source: "https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-12-03-fredens-tid",
  },
  {
    host: "Jano / Vallentuna Teater",
    venue: "vallentuna-teater",
    title: "Jano — James & Karin Experience",
    date: "2027-02-21",
    addedDate: "2026-12-20",
    when: "Sön 21 feb · 18:30",
    time: "18:30",
    cat: "KULTUR",
    note: "Hyllning till Karin Ljungman och 70-talets barnsånger som Älgarna demonstrerar, med James Hollingworth och yngre musiker. Jano på Vallentuna Teater. Biljetter via Nortic.",
    source: "https://www.nortic.se/ticket/event/90088",
  },
].map((e) => ({
  img: FALLBACK_IMG,
  ...e,
}));

export const EVENT_CONTENT = {
  "Saga Bio: Hösten med Göran": {
    body: `<p>Söndag 3 januari kl. 18–20 i <strong>Kårsta-Ekskogens bygdegård</strong>. Göran är singel igen och nybakad naprapat. När USA:s president får nackspärr under ett Nato-möte i stan hamnar hon plötsligt på hans behandlingsbänk, och både världspolitiken och Görans kärleksliv står på spel. Med Peter Magnusson, David Hellenius, Mirja Turestedt med flera. Barntillåten.</p>
      <p>Biljett 120 kr. Boka plats via Saga Bio och betala på plats med Swish eller kontant; platsen hålls till 15 minuter före start. Källa och bild: <a href="https://bygdegarden.nu/evenemang/hosten-med-goran-kopia" target="_blank" rel="noopener">bygdegarden.nu</a>.</p>`,
  },
  "Saga Bio: Färskt vatten åt blommorna": {
    body: `<p>Söndag 17 januari kl. 18–21 i <strong>Kårsta-Ekskogens bygdegård</strong>. Violette är kyrkogårdsvaktmästare i en liten stad i Bourgogne. När en poliskommissarie kommer till stan avslöjas länge begravda hemligheter, och Violette tvingas konfrontera sitt förflutna, samtidigt som hon kanske får en nytändning för livet och kärleken. Baserad på den bästsäljande boken med samma namn. Från 11 år.</p>
      <p>Biljett 120 kr. Boka plats via Saga Bio och betala på plats med Swish eller kontant; platsen hålls till 15 minuter före start. Källa och bild: <a href="https://bygdegarden.nu/evenemang/farskt-vatten-at-blommorna" target="_blank" rel="noopener">bygdegarden.nu</a>.</p>`,
  },
  "Brädspelskväll i Orkesta": {
    body: `<p>Onsdag 20 januari kl. 18–21 i Orkesta Bygdegård, Lindholmen. Här finns ett brett urval av spel för alla åldrar, oavsett om du är nybörjare eller inbiten brädspelare. Gratis.</p>
      <p>Arrangör: Orkesta hembygdsförening. Källa och bild: <a href="https://www.orkestahembygd.se/event/brdspelskvll-2-lyk84" target="_blank" rel="noopener">orkestahembygd.se</a>.</p>`,
  },
  "Murder mystery-kväll i Orkesta": {
    body: `<p>Fredag 5 februari kl. 19–22 i Orkesta Bygdegård, Lindholmen. Under kvällen blir deltagarna mordutredare och försöker tillsammans lösa ett olöst fall från Hidden Reality: vittnesförhör, polisutredningar, obduktionsrapporter, bilder från mordplatsen och nyhetsartiklar ska granskas och teorierna diskuteras.</p>
      <p>Åldersgräns 15 år. Anmälningsavgift 150 kr, 100 kr för medlemmar. Sista anmälningsdag 22 januari. Arrangör och källa: <a href="https://www.orkestahembygd.se/event/murdermystery" target="_blank" rel="noopener">Orkesta hembygdsförening</a>.</p>`,
  },
  "Orkestaloppet": {
    body: `<p>Söndag 14 februari kl. 11–13 i Orkesta. Ett lopp för hela familjen där alla tar sig runt i sin egen takt: slingan är 2,2 km och du väljer själv hur många varv du springer, joggar eller promenerar. Nummerlapp, medalj, dryck och något energirikt efter loppet ingår.</p>
      <p>Hämta nummerlappen på bygdegården gärna 30 minuter före start; gemensam uppvärmning kl. 10.45. Efteråt finns korv, kaffe och fika att köpa i Orkesta bygdegård.</p>
      <p>Startavgift: vuxen 100 kr, barn 50 kr, familj (2 vuxna och upp till 4 barn) 250 kr, 200 kr för medlemmar. Arrangör och källa: <a href="https://www.orkestahembygd.se/event/orkestaloppet" target="_blank" rel="noopener">Orkesta hembygdsförening</a>.</p>`,
  },
  "Invigning av NAVet i Bällstaberg": {
    body: `<p>Tisdag 2 februari kl. 17–19 inviger Vallentuna kommun den nya mötesplatsen NAVet på Bällstabergs torg 10. Det blir bandklippning, uppträdanden, musik och prova-på-aktiviteter. Kulturskolans elever är kvällens stjärnor och visar bredden i det kulturskolan erbjuder på NAVet. Biblioteket och Ung &amp; Aktiv fritid är också där, och kommunstyrelsens ordförande Johan Skog håller tal.</p>
      <p>Resten av vecka 5 fortsätter invigningen med sagostund för förskolor och aktiviteter för ungdomar och seniorer. Kommunen lägger ut hela programmet i slutet av januari. Arrangör: Kultur- och fritidsförvaltningen. Källa: <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-12-22-invigning-navet-i-ballstaberg" target="_blank" rel="noopener">Vallentuna kommuns evenemangskalender</a>. Bild: Vallentuna kommun, med väggmålningen ”Vi stannar kvar här” av Rana Kadry.</p>`,
  },
  "barnKUL Julgransplundring": {
    body: `<p>Lördag 9 januari kl. 11–11:45 dansar vi ut julen i Vallentuna Kulturhus. Vallentuna Folkdansförening leder sång och dans runt granen för hela familjen.</p>
      <p>Gratis, ingen föranmälan. Arrangör: Kultur Vallentuna. <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-12-18-barnkul-julgransplundring" target="_blank" rel="noopener">Kommunens sida</a>. Bild: Vallentuna kommun.</p>`,
  },
  "barnKUL Knattebio: Jumpers Operation Bäver": {
    body: `<p>Lördag 16 januari kl. 11–12:45 visar Kultur Vallentuna den animerade sci-fi-komedin <em>Jumpers Operation Bäver</em> på knattebion i Vallentuna Kulturhus. 19-åriga djurvännen och aktivisten Mabel Tanaka använder ny teknik för att föra över sitt medvetande till en naturtrogen robotbäver.</p>
      <p>Gratis, ingen förbokning. <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-12-18-barnkul-jumpers-operation-baver" target="_blank" rel="noopener">Kommunens sida</a>. Bild: Vallentuna kommun.</p>`,
  },
  "barnKUL Sagoyoga": {
    body: `<p>Lördag 30 januari kl. 11–11:40 i Vallentuna Kulturhus. Med fantasin, roliga positioner och övningar tar Julia Fredäng med barn 3–7 år och deras vuxna ut på en yogaresa med sagan som utgångspunkt.</p>
      <p>Gratis, ingen föranmälan. Arrangör: Kultur Vallentuna. <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-12-15-barnkul-sagoyoga" target="_blank" rel="noopener">Kommunens sida</a>. Bild: Vallentuna kommun.</p>`,
  },
  "Hembygdstorsdag — Hemberga, brunnen som försvann": {
    body: `<p>Torsdag 4 februari kl. 19–20 i Kulturrummet, Vallentuna Kulturhus. Kring sekelskiftet 1900 hade brunnshotellen sin glansperiod, och i Täby kyrkby växte en verksamhet upp kring Hemberga brunn med ”Sveriges mest radioaktiva vatten”. Kvällen handlar om brunnslivet ur en musikers synvinkel, och om hur brunnen försvann. Jan Thor framför musiken.</p>
      <p>Fri entré, ingen anmälan. Arrangörer: Vallentuna Hembygdsförening och Kultur Vallentuna. <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-12-16-hembygdstorsdag---hemberga---brunnen-som-forsvann" target="_blank" rel="noopener">Kommunens sida</a>. Bild: Vallentuna kommun.</p>`,
  },
  "Jano — Mats och Morgan feat. Henrik Linder": {
    body: `<p>Söndag 7 februari kl. 18:30 på Vallentuna Teater. Mats Öberg på klaviatur och Morgan Ågren på trummor har i över fyra decennier gjort musik i gränslandet mellan jazz, fusion, rock och progg. Den här kvällen spelar de med basisten Henrik Linder, känd från Dirty Loops.</p>
      <p>Biljetter: <a href="https://www.nortic.se/ticket/event/90085" target="_blank" rel="noopener">Nortic</a> · <a href="https://jano.nu/mats-morgan" target="_blank" rel="noopener">jano.nu</a>.</p>`,
  },
  "Jano — James & Karin Experience": {
    body: `<p>Söndag 21 februari kl. 18:30 på Vallentuna Teater. En kväll tillbaka till 70-talets barnsånger, som ”Älgarna demonstrerar” och ”Hur ska jag göra för att komma över vägen?”. James Hollingworth gjorde dem tillsammans med Karin Ljungman, och kvällen är en hyllning till Karin.</p>
      <p>Med James Hollingworth, Ida Lindberg (sång, slagverk), Anton Toorell (gitarr, sång), Vilhelm Bromander (kontrabas), Alex Zethson (piano, gitarr, sång) och Cornelia Nilsson (trummor, sång).</p>
      <p>Biljetter: <a href="https://www.nortic.se/ticket/event/90088" target="_blank" rel="noopener">Nortic</a> · <a href="https://jano.nu/hollingworth" target="_blank" rel="noopener">jano.nu</a>.</p>`,
  },
  "Fredens tid – samtal med Stig Fredrikson": {
    body: `<p>Onsdag 17 februari kl. 19–20 i <strong>Kulturrummet, Vallentuna Kulturhus</strong>. Årets första Samtal i Samtiden med Stig Fredrikson, journalist, författare och tidigare redaktionschef för SVT:s Aktuellt, som under många år var korrespondent i USA och Sovjetunionen. Utgångspunkten är hans bok <em>Fredens tid: det som formade mig</em>, om ett liv i det fria ordets tjänst och om varför yttrandefriheten måste försvaras.</p>
      <p>Arrangörer: Åbybergskyrkans församling, Kultur Vallentuna, Bilda och Bibliotek Vallentuna. Källa och bild: <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-12-03-fredens-tid" target="_blank" rel="noopener">Vallentuna kommuns evenemangskalender</a>.</p>`,
  },
  "Saga Bio: Arne goes to space": {
    body: `<p>Torsdag 3 december kl. 18–20 i <strong>Kårsta-Ekskogens bygdegård</strong>. Bröderna Arne och Stefan fyller dagarna i norrländska Brobyn med vedhuggning och jaktlagsgnabb, tills en utomjording kraschlandar bakom vedboden. Arne döper honom till Roland, Stefan vill inte ha någon snyltande rymdgubbe under sitt tak.</p>
      <p>Biljett 120 kr. Boka plats via Saga Bio och betala på plats med Swish eller kontant; platsen hålls till 15 minuter före start. Källa och bild: <a href="https://bygdegarden.nu/evenemang/arne-goes-to-space-kopia" target="_blank" rel="noopener">bygdegarden.nu</a>.</p>`,
  },
  "Jul på Granby gård – julbord på Hökeriet": {
    body: `<p>Torsdagar, fredagar och lördagar 3–18 december på <strong>Hökeriet, Orkesta Granby Gård</strong>. Traditionellt men personligt utformat julbord, med gott om gröna rätter för den som vill. Sällskapet samlas i det frostbitna, juldekorerade växthuset för varm glögg innan det är dags att gå till bords. Sittningarna är två timmar, kl. 13–15 eller 17–19 beroende på dag.</p>
      <p>Från 495 kr per person, sällskap upp till 30 personer. Lediga datum och bokning: <a href="https://hokeriet.understory.io/sv" target="_blank" rel="noopener">Hökeriets bokning</a>.</p>`,
  },
  "Julmarknad på fritidsgården Mega": {
    body: `<p>Fredag 4 december kl. 16–20 på <strong>fritidsgården Mega</strong>, Gymnasievägen 5. Julmarknad för barn, ungdomar och familjer med musik, julaktiviteter, loppis, försäljning till klasskassor, varm choklad, glögg, lussebullar och brända mandlar. Under kvällen blir det också julmys för ungdomar med fika, julmusik, spel, pyssel och Open Mic.</p>
      <p>Arrangör: Ung Fritid, Vallentuna kommun. Källa: <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-11-27-julmarknad-fritidsgarden-mega" target="_blank" rel="noopener">Vallentuna kommuns evenemangskalender</a>. Bild: Pixabay, via kommunen.</p>`,
  },
  "Julpyssel i Orkesta bygdegård": {
    body: `<p>Lördag 5 december i <strong>Orkesta bygdegård, Lindholmen</strong>. Två pysselpass: kl. 10–12 (rekommenderat 3–6 år) och kl. 12.30–14.30 (från 7 år). Åldrarna är bara en rekommendation, barn är välkomna i båda grupperna. Våfflor och dryck till försäljning.</p>
      <p>Entré för pysslande barn 50 kr (medlem) eller 100 kr. Källa: <a href="https://www.orkestahembygd.se/event/julpyssel-1" target="_blank" rel="noopener">Orkesta hembygdsförening</a>.</p>`,
  },
  "Saga Bio: Jönssonligan och Wall Enberg": {
    body: `<p>Söndag 6 december kl. 18–20 i <strong>Kårsta-Ekskogens bygdegård</strong>. Efter att ha blivit lurade av Wall Enberg bestämmer sig Jönssonligan för att stjäla hans mest kära ägodel: ett konstverk värt 400 miljoner kronor i hans privata Franz Jäger-valv.</p>
      <p>Biljett 120 kr. Boka plats via Saga Bio och betala på plats med Swish eller kontant. Källa och bild: <a href="https://bygdegarden.nu/evenemang/jonssonligan-wall-enberg" target="_blank" rel="noopener">bygdegarden.nu</a>.</p>`,
  },
  "Cafébio: Jönssonligan och Wall Enberg": {
    body: `<p>Torsdag 10 december kl. 13–15 i <strong>Kårsta-Ekskogens bygdegård</strong>. Saga Bios cafébio visar <em>Jönssonligan &amp; Wall Enberg</em>, där ligan ska stjäla Wall Enbergs konstverk ur Franz Jäger-valvet.</p>
      <p>Biljett 80 kr. Boka plats via Saga Bio och betala på plats med Swish eller kontant. Källa och bild: <a href="https://bygdegarden.nu/evenemang/jonssonligan-wall-enberg-kopia" target="_blank" rel="noopener">bygdegarden.nu</a>.</p>`,
  },
  "Julklappsinslagning med julmys": {
    body: `<p>Måndag 21 december kl. 18–21 i <strong>Orkesta bygdegård, Lindholmen</strong>. Ta med dina julklappar och få dem inslagna, eller skapa egna paket med inspiration på plats. Ett kreativt och avkopplande kvällsevenemang för vuxna där fika, inslagspapper, snören och julstämning ingår.</p>
      <p>Avgift 80 kr. Källa: <a href="https://www.orkestahembygd.se/event/paketinslagning" target="_blank" rel="noopener">Orkesta hembygdsförening</a>.</p>`,
  },
  "barnKUL Sagoyoga": {
    body: `<p>Lördag 28 november kl. 11–11.45 i <strong>Kulturrummet, Vallentuna Kulturhus</strong>. Lekfull familje- och barnyoga för barn 3–7 år med en medföljande vuxen. Julia Fredäng leder rörelser, andningsövningar och avslappning, vävda samman med högläsning och sagoberättande.</p>
      <p>Gratis, ingen förbokning. Arrangör: Kultur Vallentuna. Källa och bild: <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-11-18-barnkul-sagoyoga" target="_blank" rel="noopener">Vallentuna kommuns evenemangskalender</a>.</p>`,
  },
  "Vernissage: Söderbergarna på Klockarborg": {
    body: `<p>Söndag 29 november kl. 13–14 i <strong>KUBen, Karby bibliotek</strong>. Vernissage för föreningen Klockarborgs Vänners 30-årsjubileumsutställning om den barnrika familjen Söderberg, som under 100 år bodde i stugorna på Klockarborg i Lilla Garn. Brev, dagböcker och handlingar ger en inblick i familjemedlemmarnas liv. Invigningstal kl. 13 av föreningens ordförande.</p>
      <p>Utställningen visas i Karby KUBen till och med 31 januari 2027 och därefter i Vallentuna Kulturhus under februari 2027. Källa och bild (Klockarborgsstugorna i frost): <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-11-25-vernissage-soderbergarna-pa-klockarborg" target="_blank" rel="noopener">Vallentuna kommuns evenemangskalender</a>.</p>`,
  },
  "JazzOnsdag med Basic Big Band": {
    body: `<p>Onsdag 2 december kl. 19.30–20.30 på <strong>Caféscenen, Vallentuna Kulturhus</strong>. Basic Big Band spelar i den klassiska storbandsuppsättningen med saxar, trumpeter, tromboner och komp, med Cecilia Franzén på sång och Magnus Bohman som bandledare. Mest swing, men även rockabilly, shuffle och sydamerikanskt.</p>
      <p>Fri entré. Källa och bild: <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-09-22-jazzonsdag/2026-12-02" target="_blank" rel="noopener">Vallentuna kommuns evenemangskalender</a>.</p>`,
  },
  "BarnKUL film: En apkul jul": {
    body: `<p>Lördag 5 december kl. 11–12 i <strong>Kulturrummet, Vallentuna Kulturhus</strong>. Nicke Nyfiken och Mannen med den gula hatten räknar ner till julafton, men ingen av dem vet vad den andra ska få i julklapp. Animerad film med svenskt tal, 58 minuter.</p>
      <p>Fri entré och inga biljetter, sätt er där det är ledigt. Arrangör: Kultur Vallentuna. Källa och bild: <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-10-20-barnkul-film-en-apkul-jul" target="_blank" rel="noopener">Vallentuna kommuns evenemangskalender</a>.</p>`,
  },
  "Om en ö i en sjö – bokprat med Gunilla Blomé": {
    body: `<p>Lördag 5 december kl. 14–15 på <strong>biblioteket i Vallentuna Kulturhus</strong>. Gunilla Blomé var sommargästbarn på Vinön i Hjälmaren under 1940- och 50-talen, och blev sedan journalist och författare. Utifrån boken <em>Vinön: Berättelser från längesen tillbaks</em> bjuder hon på historier och lite musik om en ö där det byggdes hus för Amerikapengar och muttrades åt stassarna.</p>
      <p>Arrangör: Bibliotek Vallentuna. Källa och bild: <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-11-17-om-en-o-i-en-sjo" target="_blank" rel="noopener">Vallentuna kommuns evenemangskalender</a>.</p>`,
  },
  "Live på bio: Simson och Delila": {
    body: `<p>Lördag 5 december kl. 18 på <strong>Vallentuna Teater</strong>. Saint-Saëns opera om den bibliska hjälten och filistéen Delila direktsänds från Metropolitan i New York. Giacomo Sagripanti dirigerar, med mezzosopranen Aigul Akhmetshina och tenoren Clay Hilley i huvudrollerna. Speltid cirka 3 timmar och 54 minuter inklusive två pauser.</p>
      <p>Biljetter via <a href="https://nortic.se/ticket/event/85592" target="_blank" rel="noopener">Nortic</a>. Källor: Nortic och <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-09-22-live-pa-bio-samson-och-delila" target="_blank" rel="noopener">Vallentuna kommuns evenemangskalender</a> (bild).</p>`,
  },
  "Luciakonsert med Vallentuna Kulturskola": {
    body: `<p>Fredag 11 december i <strong>Vallentuna kyrka</strong>. Vallentuna Kulturskola ger två luciakonserter, kl. 18.00 och kl. 19.30, med elever i sång, dans och musik. I samarbete med Vallentuna församling.</p>
      <p>Fribiljetter bokas via <a href="https://tickets.nortic.se/ticket/event/88942" target="_blank" rel="noopener">Nortic</a> från 1 december kl. 10. Hörslinga finns. Källor: <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-11-20-luciakonsert-i-vallentuna-kyrka" target="_blank" rel="noopener">Vallentuna kommuns evenemangskalender</a> (även bild) och Nortic.</p>`,
  },
  "barnKUL Julpyssel": {
    body: `<p>Lördag 12 december i <strong>Kreativa verkstaden, Vallentuna Kulturhus</strong>. Traditionellt julpyssel för hela familjen som Lovisa Wänn leder. Tre pass: kl. 11–11.50, 12–12.50 och 13–14.</p>
      <p>Gratis och ingen föranmälan, men begränsat antal platser. Arrangör: Kultur Vallentuna. Källa och bild: <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-10-21-barnkul-julpyssel" target="_blank" rel="noopener">Vallentuna kommuns evenemangskalender</a>.</p>`,
  },
  "Juldagsbio: Jönssonligan och Wall Enberg": {
    body: `<p>Juldagen, fredag 25 december kl. 15 på <strong>Vallentuna Teater</strong>. Efter att ha blivit lurade av Wall Enberg planerar Jönssonligan sin mest vågade kupp: konstverket Plutons tron i hans privata Franz Jäger-valv. Med Robert Gustafsson, Jonas Karlsson, Anders Jansson, Jennie Silfverhjelm och Johan Rabaeus. Svensk komedi, 92 minuter, från 7 år (yngre i målsmans sällskap).</p>
      <p>Biljett 90 kr i förköp via <a href="https://nortic.se/ticket/event/85729" target="_blank" rel="noopener">Nortic</a> eller i bibliotekskassan, i entrén endast Swish. Källor: Nortic och <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-09-22-juldagsbio-jonssonligan-och-wall-enberg" target="_blank" rel="noopener">Vallentuna kommuns evenemangskalender</a> (bild).</p>`,
  },
  "Bio Halvåtta: Färskt vatten till blommorna": {
    body: `<p>Juldagen, fredag 25 december kl. 19.30 på <strong>Vallentuna Teater</strong>. Violette är kyrkogårdsvaktmästare i en liten stad i Bourgogne, tills en poliskommissaries ankomst river upp länge begravda hemligheter. Baserad på den bästsäljande romanen. Regi Jean-Pierre Jeunet, med Matthias Schoenaerts, Leïla Bekhti och Dominique Pinon. Drama, franskt tal, 135 minuter.</p>
      <p>Biljett 120 kr i förköp via <a href="https://nortic.se/ticket/event/85727" target="_blank" rel="noopener">Nortic</a> eller i bibliotekskassan, i entrén endast Swish. Källor: Nortic och <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-09-22-bio-halvatta-farskt-vatten-till-blommorna" target="_blank" rel="noopener">Vallentuna kommuns evenemangskalender</a> (bild).</p>`,
  },
  "Speläventyrsworkshop": {
    body: `<p>Tisdag 29 december kl. 13–15 i <strong>Vallentuna Kulturhus</strong> (rummet Bang). Skriv ett eget speläventyr, en berättelse med olika vägar där den som läser bestämmer vad som ska hända. För dig som är 10–19 år.</p>
      <p>Anmälan till barnbiblioteket eller på biblioteket senast 28 december. Arrangör: Bibliotek Vallentuna. Källa och bild: <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-11-18-spelaventyrsworkshop" target="_blank" rel="noopener">Vallentuna kommuns evenemangskalender</a>.</p>`,
  },
  "Lovfilm: Zootropolis 2": {
    body: `<p>Tisdag 29 december kl. 14–15.50 i <strong>Kulturrummet, Vallentuna Kulturhus</strong>. I Disneys <em>Zootropolis 2</em> följer poliserna Judy Hopps och Nick Wilde spåren efter en mystisk reptil som ställer däggdjursmetropolen på ända.</p>
      <p>Gratis. Arrangör: Kultur Vallentuna. Källa och bild: <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-09-23-lovfilm-zootropolis-2" target="_blank" rel="noopener">Vallentuna kommuns evenemangskalender</a>.</p>`,
  },
  "Funkisfestivalen 2027 i Vallentuna": {
    body: `<p>Fredag 22 januari kl. 19–21 på <strong>Vallentuna Teater</strong>. Funkisfestivalen är Sveriges största melodifestival för personer över 15 år inom LSS. Nio Vallentunaartister har tränat sång och framträdande med en lärare från Vallentuna Kulturskola, och alla sjunger live med en professionell orkester. Vinnaren går vidare till en regionfinal.</p>
      <p>Fribiljetter hämtas i biblioteket från 9 januari, först till kvarn. Teckenspråkstolk på scenen, fika att köpa i pausen. Arrangör: Aktiv Fritid. Källa: <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-11-11-funkisfestivalen-2027" target="_blank" rel="noopener">Vallentuna kommuns evenemangskalender</a>. Bild: illustration, Upptäck Vallentuna.</p>`,
  },
  "Live på bio: Flickan från Vilda Västern": {
    body: `<p>Lördag 23 januari kl. 19 på <strong>Vallentuna Teater</strong>. Puccinis guldruschdrama i Metropolitanoperans första nyproduktion av verket på över 30 år, regi Richard Jones. Vida Miknevičiūtė gör Minnie, SeokJong Baek banditen Dick Johnson och Christopher Maltman sheriffen Jack Rance. Keri-Lynn Wilson dirigerar. Italienska med svensk text, cirka 3 timmar 15 minuter med en paus.</p>
      <p>Biljett 270 kr, under 26 år 205 kr, via <a href="https://nortic.se/ticket/event/85777" target="_blank" rel="noopener">Nortic</a>. Källor: Nortic och <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-09-23-live-pa-bio-flickan-fran-vilda-vastern" target="_blank" rel="noopener">Vallentuna kommuns evenemangskalender</a> (bild: Met Opera / Robert Workman).</p>`,
  },
  "Varje tugga är en måltid – Richard Tellström": {
    body: `<p>Söndag 24 januari kl. 14–15 i <strong>Kulturrummet, Vallentuna Kulturhus</strong>. Richard Tellström, mathistoriker och docent i måltidskunskap, föreläser om idéerna bakom den svenska matens bästa och värsta, varför rätter går ur tiden och varför svensk mat blev som den blev. Känd från bland annat <em>Historieätarna</em> och julkalendern <em>Tusen år till julafton</em>.</p>
      <p>Fri entré. Arrangör: Kultur Vallentuna och Studiefrämjandet i Mälardalen. Källa och bild: <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-10-21-varje-tugga-ar-en-maltid-med-richard-tellstrom" target="_blank" rel="noopener">Vallentuna kommuns evenemangskalender</a>.</p>`,
  },
  "Faurés Requiem": {
    body: `<p>Söndag 22 november kl. 18 i <strong>Vallentuna kyrka</strong>. Damkören Vocales med Susanne Francett (sopran), Christiane Höjlund (alt) och Sigvard Selinus (orgel och piano), under ledning av Stefan Fred. Fri entré.</p>
      <p>Källa: <a href="https://www.svenskakyrkan.se/kalender?eventId=4dc1525b9c774fa6bfc2bc90d45d8719&amp;webId=1374643" target="_blank" rel="noopener">Svenska kyrkan Vallentuna</a>. Foto: Helen Simonsson, Wikimedia Commons (CC BY-SA 4.0).</p>`,
  },
  "Julmarknad på Bygdegården i Ekskogen": {
    body: `<p>Lördag 28 november kl. 11–14.30 i <strong>Kårsta-Ekskogens bygdegård</strong> i Ekskogen. Lokala utställare säljer kransar, betongtomtar, julblommor, ljus, hembakat, honung, kaffe och julgodis.</p>
      <p>Tomten tar emot önskelistor kl. 12–13. Det finns julfika, smörgåsar, lotteri till förmån för bygdegården, tipsrunda för barn och musikanter. Arrangör: Kårsta-Ekskogens Bygdegårdsförening, <a href="https://bygdegarden.nu/evenemang/julmarknad-pa-bygdegarden" target="_blank" rel="noopener">bygdegarden.nu</a>.</p>`,
  },
  "En stunds musik i Vada kyrka": {
    body: `<p>Lördag 28 november kl. 15 i <strong>Vada kyrka</strong>. Blandad repertoar av tango, jazz och klassiskt med Maija Staff (sång), Inger Nordebo-Dahlkvist (piano och orgel) och Jan Dahlkvist (kontrabas). Fri entré. Össeby församling i samarbete med Össeby hembygdsförening.</p>
      <p>Källa: <a href="https://www.svenskakyrkan.se/osseby/hostens-konsertprogram" target="_blank" rel="noopener">Össeby församlings konsertprogram</a>. Foto: EnDumEn, Wikimedia Commons (CC BY-SA 3.0).</p>`,
  },
  "Julkonsert med Össeby Gospel": {
    body: `<p>Lördag 5 december kl. 15–16 i <strong>Kårsta kyrka</strong>. Össeby Gospel under ledning av Evelina Gard. Fri entré.</p>
      <p>Källa: <a href="https://www.svenskakyrkan.se/kalender?eventId=4e28463e98c34a47952720c257bdba8d" target="_blank" rel="noopener">Svenska kyrkan</a>. Foto: Ulkl, Wikimedia Commons (public domain).</p>`,
  },
  "Julkonsert med Vallentuna Gospel och Young Voices": {
    body: `<p>Andra söndagen i advent, 6 december kl. 19–20, i <strong>Vallentuna kyrka</strong>. Vallentuna Gospel och Young Voices under ledning av Anders Henriksson, med kompgrupp och stråkensemble.</p>
      <p>Entré 50 kr. Biljetter via Nortic, släpps 23 november. Källa: <a href="https://www.svenskakyrkan.se/kalender?eventId=71eb9730e0364652a2a6612832c547cf" target="_blank" rel="noopener">Svenska kyrkan</a>. Foto: Kateryna Baiduzha, Wikimedia Commons (CC BY-SA 4.0).</p>`,
  },
  "Julkonsert med Vallentuna Blåsorkester": {
    body: `<p>Lördag 12 december kl. 15–16 i <strong>Kårsta kyrka</strong>. Vallentuna Blåsorkester under ledning av musiklärare från Vallentuna Kulturskola. Fri entré.</p>
      <p>Källa: <a href="https://www.svenskakyrkan.se/kalender?eventId=ecf996314b47497dbb94dcce3922b720" target="_blank" rel="noopener">Svenska kyrkan</a> och <a href="https://www.svenskakyrkan.se/osseby/hostens-konsertprogram" target="_blank" rel="noopener">Össeby församlings konsertprogram</a>. Historisk bild: Riksantikvarieämbetet via Wikimedia Commons (fri från kända upphovsrättsliga begränsningar).</p>`,
  },
  "Julkonsert med Cantaton och Fortissimo": {
    body: `<p>Måndag 14 december kl. 19–20 i <strong>Vallentuna kyrka</strong>. Vallentunakören Cantaton i samarbete med Stockholmskören Fortissimo, med körledare och musiker från Kungliga Musikhögskolan: Petter Almén (piano), Elias Dalenbring (bas) och Edvin Grahn (trummor). Körledare Mikaela Lindgren och Lovisa Brynolfsson.</p>
      <p>Entré 100 kr via Swish (student, pensionär och barn 50 kr). Källa: <a href="https://www.svenskakyrkan.se/kalender?eventId=3300e5894b0843af8dd73d9986c329cf" target="_blank" rel="noopener">Svenska kyrkan</a>. Foto: Zquid, Wikimedia Commons (CC BY-SA 4.0).</p>`,
  },
  "Utomhusbio – Grannfejden": {
    body: `<p>Söndag 9 augusti kl. 21–23 vid Orkesta bygdegård i Lindholmen. Fri entré — ta med filt eller campingstol. Filmen <em>Grannfejden</em> (feelgood/drama). Popcorn och biosnacks till försäljning.</p>
      <p>Kalender: <a href="https://www.orkestahembygd.se/event" target="_blank" rel="noopener">orkestahembygd.se/event</a>.</p>`,
  },
  "Gravröset Festival": {
    body: `<p>Experimentell musik- och konstfestival i <strong>Svista, Brottby</strong> (14–16 augusti). Biljetter via Billetto; arrangören Rosa Händer anger att det är ett medlemsarrangemang.</p>
      <p>Mer info: <a href="https://www.gravrosetfestival.se/sv" target="_blank" rel="noopener">gravrosetfestival.se</a> · biljetter: <a href="https://billetto.se/e/gravroset-festival-2026-biljetter-1859379" target="_blank" rel="noopener">Billetto</a>.</p>`,
  },
  "Smaka på Vallentuna": {
    body: `<p>Lokal matdag på <strong>Langhard Lantbruk</strong> i Markim (Lena 50) lördag 29 augusti kl. 11–14 — matmakare, föreläsning och smakprover.</p>
      <p>För att smaka lokal mat krävs anmälan enligt arrangören. Info: <a href="https://upplandsbygd.se/save-the-date-smaka-pa-vallentuna/" target="_blank" rel="noopener">upplandsbygd.se</a>.</p>`,
  },
  "Tema MAT & Smakresan Vallentuna": {
    body: `<p>Lördag 10 oktober kl. 10–15 i <strong>Vallentuna Kulturhus</strong> — matfest med utställare, smakprover, film, presentationer och föredrag. Fri entré till allt.</p>
      <p>Bland annat: utställningen <em>MAT – mer än en måltid</em>, lokala producenter (t.ex. Surgubbens, Bällsta Trädgård Musteri, Ljuvliga bakverk), barnKUL Råttatoullie, förbokade Vallentunatallrikar och föredrag med Johan Jörgensen (“Mr Foodtech”).</p>
      <p>Förboka kostnadsfri Vallentunatallrik senast 5/10: <a href="https://upplandsbygd.se/smakresan/" target="_blank" rel="noopener">upplandsbygd.se/smakresan</a>. Arrangör: Kultur Vallentuna i samarbete med Studiefrämjandet Mälardalen och Smakresan Vallentuna. Källa: <a href="https://www.vallentuna.se/evenemang-och-upplevelser/evenemangskalender/2026/10/tema-mat--smakresan-vallentuna/" target="_blank" rel="noopener">vallentuna.se</a>.</p>`,
  },
  "Naturen och idrottens dag": {
    body: `<p>Lördag 29 augusti kl. 11–14 på <strong>Vallentuna IP</strong>. Prova aktiviteter med föreningar och aktörer — en familjedag kring idrott, fritid och natur. Fri entré.</p>
      <p>Info: <a href="https://www.vallentuna.se/fritid-och-kultur/kulturskola/aktuellt-och-evenemang/" target="_blank" rel="noopener">vallentuna.se</a>.</p>`,
  },
  "Scenfredag – Axman Band": {
    body: `<p>Fredag 28 augusti kl. 19 på Caféscenen i Vallentuna Kulturhus — blues och rock med Axman Band. Insläpp från 18:30. Biljetter från 150 kr.</p>
      <p>Boka: <a href="https://www.nortic.se/ticket/show/353467" target="_blank" rel="noopener">Nortic</a>.</p>`,
  },
  "Lovbio: Vaiana": {
    body: `<p>Torsdag 13 augusti kl. 14:00 på <strong>Vallentuna Teater</strong> (Gymnasievägen 4B) — lovbio med Disneys <em>Vaiana</em> i live action. Arrangör: Tuna Bio / Kultur Vallentuna.</p>
      <p>Biljetter 90 kr: <a href="https://nortic.se/ticket/event/82660" target="_blank" rel="noopener">Nortic</a> · <a href="https://www.vallentuna.se/evenemang-och-upplevelser/evenemangskalender/2026/08/lovbio-vaiana--live-action/" target="_blank" rel="noopener">kommunens kalender</a>.</p>`,
  },
  "Drop-in Väsby kvarn": {
    body: `<p>Lördagsöppet i <strong>Väsby kvarn</strong> vid Kvarnbadet — Väsby kvarnförening bemannar kvarnen och visar utställningen om historien och funktionen. Packa gärna picknickkorgen. Fri entré.</p>
      <p>Öppet bl.a. 15 och 22 augusti kl. 12–14. Större fest: <em>Kvarnens dag</em> 5 september. Info: <a href="https://www.vallentuna.se/evenemang-och-upplevelser/evenemangskalender/2026/08/drop-in-vasby-kvarn2/" target="_blank" rel="noopener">vallentuna.se</a>.</p>`,
  },
  "Living Room Concert — Roslagens ungdomsspelmanslag": {
    body: `<p>Tisdag 18 augusti kl. 19 i trädgården på <strong>Rosenlundsvägen 14</strong>, östra Bällsta — Living Room Concert med Roslagens spelmanslags ungdomssektion. Arrangör: VaDoM (Vallentuna Dans och Musikförening).</p>
      <p>Ta med något att sitta på och kaffekorg. <strong>Fri entré.</strong> Program: <a href="https://vadom.se/program.html" target="_blank" rel="noopener">vadom.se</a>.</p>`,
  },
  "Hembygdstorsdag — Porkalaparentesen": {
    body: `<p>Torsdag 3 september kl. 19–20 i Kulturrummet, Vallentuna Kulturhus — Hembygdstorsdag med Vallentuna Hembygdsförening. Henrik Wirén berättar om Porkalaparentesen 1944–1956.</p>
      <p>Info: <a href="https://www.hembygd.se/vallentuna/activities/55941" target="_blank" rel="noopener">hembygd.se / Vallentuna</a>.</p>`,
  },
  "Hembygdstorsdag — Svensk militärmusik": {
    body: `<p>Torsdag 1 oktober kl. 19–20 i Kulturrummet, Vallentuna Kulturhus — Hembygdstorsdag om svensk militärmusik genom femhundra år (jubileumsår 2026).</p>
      <p>Info: <a href="https://www.hembygd.se/vallentuna/activities/55942" target="_blank" rel="noopener">hembygd.se / Vallentuna</a>.</p>`,
  },
  "Bio Halvåtta: The Invite": {
    body: `<p>Torsdag 27 augusti kl. 19:30 på Vallentuna Teater — <em>The Invite</em>, dramakomedi av Olivia Wilde med Seth Rogen, Penélope Cruz och Edward Norton. Arrangör: Tuna Bio / Kultur Vallentuna.</p>
      <p>Biljetter 120 kr: <a href="https://nortic.se/ticket/event/85436" target="_blank" rel="noopener">Nortic</a>.</p>`,
  },
  "Kvarnens dag": {
    body: `<p>Lördag 5 september kl. 12–15 vid <strong>Väsby kvarn</strong> nära Kvarnbadet — familjefest med sång, musik, ponnyridning (4H), pyssel, korvgrillning (scouterna) och utställning i kvarnen. <strong>Fri entré.</strong></p>
      <p>Arrangör: Väsby kvarnförening i samarbete med Kultur Vallentuna. Info: <a href="https://www.vallentuna.se/evenemang-och-upplevelser/evenemangskalender/2026/09/kvarnens-dag/" target="_blank" rel="noopener">vallentuna.se</a>.</p>`,
  },
  "Konstrundan — öppna ateljéer": {
    body: `<p>12–13 september — öppna ateljéer under <strong>Konstrundan Täby Vallentuna</strong>. Se hela programmet och öppettider på konstrundans webb.</p>
      <p><a href="https://tabyvallentunakonstrunda.se/" target="_blank" rel="noopener">tabyvallentunakonstrunda.se</a>.</p>`,
  },
  "Bio Halvåtta": {
    body: `<p>Torsdag 17 september kl. 19:30 på Vallentuna Teater — bio på hemmaplan (ny biofilm var tredje torsdag). Biljetter 120 kr. Filmsättning publiceras när den är klar.</p>
      <p>Info: <a href="https://www.vallentuna.se/evenemang-och-upplevelser/evenemangskalender/2026/09/bio-halvatta/" target="_blank" rel="noopener">vallentuna.se</a>.</p>`,
  },
  "Musik i handlingstider": {
    body: `<p>Lördag 19 september kl. 13–14 på <strong>Caféscenen</strong> i Vallentuna Kulturhus — folkmusik med Vadom (Vallentuna dans- och musikförening) i samarbete med Kultur Vallentuna. Gör en paus i lördagshandeln.</p>
      <p>Info: <a href="https://www.vallentuna.se/evenemang-och-upplevelser/evenemangskalender/2026/09/musik-i-handlingstider/" target="_blank" rel="noopener">vallentuna.se</a>.</p>`,
  },
  "B.B. & The Blues Shacks": {
    body: `<p>Fredag 2 oktober kl. 19:00 på <strong>Vallentuna Teater</strong> — B.B. &amp; The Blues Shacks. Insläpp från 18:30. Arrangör: Vallentuna Bluesförening i samarbete med Kultur Vallentuna.</p>
      <p>Biljetter från 200 kr: <a href="https://nortic.se/ticket/show/353486" target="_blank" rel="noopener">Nortic</a> · bandet: <a href="https://www.bluesshacks.de/en/" target="_blank" rel="noopener">bluesshacks.de</a>.</p>`,
  },
  "Riksteatern: Den enfaldige mördaren": {
    body: `<p>Torsdag 8 oktober kl. 19:00 på Vallentuna Teater — pjäs av Dennis Magnusson, inspirerad av Hans Alfredsons film <em>Den enfaldige mördaren</em>. Cirka 2 tim 30 min inkl. paus. Servering från kl. 18.</p>
      <p>Biljetter 390 kr (ung t.o.m. 26 år 340 kr): <a href="https://nortic.se/ticket/event/81913" target="_blank" rel="noopener">Nortic</a>.</p>`,
  },
  "Scenfredag – Mr Bob’s Machinery": {
    body: `<p>Fredag 23 oktober kl. 19 på Caféscenen i Vallentuna Kulturhus — releasegig med Mr Bob’s Machinery från södra Uppland. Café Triften har servering med rättigheter. Arrangör: Vallentuna Bluesförening / Kultur Vallentuna.</p>
      <p>Biljetter från 150 kr: <a href="https://nortic.se/ticket/show/353483" target="_blank" rel="noopener">Nortic</a> eller Vallentuna bibliotek.</p>`,
  },
  "Sommarkväll med Live-Jazz": {
    body: `<p>Fredag 7 augusti kl. 19–21 på <strong>Hökeriet</strong>, Orkesta Granby Gård — sommarkväll med mat och livejazz. Jan Levander med trion <em>Jazz Latitude 59°</em>: Jan Levander (barytonsax), Mats Larsson (gitarr) och Filip Augustsson (kontrabas).</p>
      <p>Från 495 kr/person. Boka: <a href="https://hokeriet.understory.io/sv/experience/e5f1d480e8599f924086394b90a1fbab" target="_blank" rel="noopener">Hökeriet / Understory</a> · <a href="https://hokeriet.se/bokningar/" target="_blank" rel="noopener">hokeriet.se/bokningar</a>.</p>`,
  },
  "Sommarbuffé på Hökeriet": {
    body: `<p>Fredag 21 augusti kl. 19–21 på <strong>Hökeriet</strong>, Orkesta Granby Gård — sensommarbuffé med långbord i växthuset och sång av Maria. Den årliga traditionen är tillbaka.</p>
      <p>Från 495 kr/person. Boka: <a href="https://hokeriet.understory.io/sv/experience/b84495386fe4ab5e3eeed34adb116d9d" target="_blank" rel="noopener">Hökeriet / Understory</a>.</p>`,
  },
  "Granby Vikingagård — guidad visning": {
    body: `<p>Söndag 30 augusti kl. 14–15 — personlig guidning till vikingagården vid Granbyhällen. Hallbyggnad, gravar och gårdsliv under yngre järnåldern; samling vid Hökeriet på Orkesta Granby Gård.</p>
      <p>Från 200 kr/person. Boka: <a href="https://hokeriet.understory.io/sv/experience/9ec9190d8fe8512ca0d843c783c85ec7" target="_blank" rel="noopener">Hökeriet / Understory</a>.</p>`,
  },
  "Viskväll med Lindar och Liljor": {
    body: `<p>Fredag 28 augusti kl. 19–21 på <strong>Hökeriet</strong>, Orkesta Granby Gård (Granby, Vallentuna). Musikaliska duon Lindar och Liljor bjuder på visor och folkmusik — tolkningar av Dan Andersson, vallmusik och egna visor. Cirka två timmar.</p>
      <p>Biljetter från 495 kr/person. Boka: <a href="https://hokeriet.understory.io/sv/experience/b49ea0ae822f1cd02f8b2755242700d2" target="_blank" rel="noopener">Hökeriet / Understory</a> · fler bokningar: <a href="https://hokeriet.se/bokningar/" target="_blank" rel="noopener">hokeriet.se/bokningar</a>.</p>`,
  },
  "Kokroki": {
    body: `<p>Lördag 19 september kl. 10–14 på <strong>Hökeriet</strong>, Orkesta Granby Gård — <em>Kokroki</em>: krokimålning med levande kor som modeller under ledning av konstnären och illustratören Åsa Alneng.</p>
      <p>Samling på Hökeriet kl. 10 för genomgång, sedan ut till kornas. Lunch serveras kl. 12 (vegetariskt alternativ finns — maila särskild kost till <a href="mailto:info@hokeriet.se">info@hokeriet.se</a> senast två dagar innan). Vernissage kl. 14. Material ingår.</p>
      <p>Från 875 kr/person. Boka: <a href="https://hokeriet.understory.io/sv/experience/e19426ad-c1a7-4465-8ea8-675c429256d8" target="_blank" rel="noopener">Hökeriet / Understory</a>.</p>`,
  },
  "Linedance en-dagskurs": {
    body: `<p>Lördag 22 augusti kl. 10–13 i Orkesta hembygdsgård. Linedance utan partner — enkla danser, inga förkunskaper. Instruktör Linda Blumenthal (<a href="https://baramanvill.se/" target="_blank" rel="noopener">Bara man Vill</a>).</p>
      <p>Se <a href="https://www.orkestahembygd.se/event" target="_blank" rel="noopener">orkestahembygd.se/event</a> för pris och anmälan. Dagen efter: gratis <em>Kickoff &amp; prova på</em> hos Bara man Vill (23 aug).</p>`,
  },
  "Inspirationsdag om det här med Livet!": {
    body: `<p>En dag för dig mitt i livet — om stress, glädje, frihet och allt som ska få plats på 24 timmar. Föreläsningar, samtal och reflektioner med plats för igenkänning och skratt.</p>
      <p>Anmälan senast <strong>5 oktober</strong> (minst antal deltagare krävs; bindande efter antagningsbesked). Formulär: <a href="https://baramanvill.se/vara_nyfiken_angarn/" target="_blank" rel="noopener">baramanvill.se/vara_nyfiken_angarn</a> · <a href="mailto:info@baramanvill.se">info@baramanvill.se</a>.</p>`,
  },
  "barnKUL: Musikmums": {
    body: `<p>Lördag 17 oktober kl. 11–12 i <strong>Kulturrummet</strong>, Vallentuna Kulturhus (Allévägen 1) — <em>barnKUL: Musikmums</em> med tema höst.</p>
      <p>Med ramsor, sång och rörelse leker vi musik under ledning av musikpedagog Paula Ekström. För barn 3–5 år och medföljande vuxen. <strong>Gratis</strong>, ingen föranmälan.</p>
      <p>Källa: <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-10-08-barnkul-musikmums" target="_blank" rel="noopener">vallentuna.se / barnKUL: Musikmums</a>.</p>`,
  },
  "Kulturlunch: Jag har ett abnormt konstbegär": {
    body: `<p>Onsdag 14 oktober kl. 12–13 i <strong>Kulturrummet</strong>, Vallentuna Kulturhus — teatermonolog där Peter Perski gestaltar Isaac Grünewald under en månad på Långholmen 1926. Av Klaus Fischer.</p>
      <p>Biljett med lunchwrap och dryck 130 kr, utan mat 100 kr. Boka via kommunens evenemangssida / Nortic.</p>
      <p>Källa: <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-09-22-kulturlunch-jag-har-ett-abnormt-konstbegar" target="_blank" rel="noopener">vallentuna.se</a>.</p>`,
  },
  "Föreställning: Under ytan": {
    body: `<p>Fredag 16 oktober kl. 19–21 i <strong>Kulturrummet</strong>, Vallentuna Kulturhus — <em>Under ytan</em> med Lars Bethke och Dag Andersson. Svart humor och smärtsamma sanningar om anpassning i en omskakad värld.</p>
      <p>Biljetter från 150 kr: <a href="https://www.nortic.se/ticket/show/356901" target="_blank" rel="noopener">Nortic</a>.</p>`,
  },
  "Samtal i samtiden: Hopp!": {
    body: `<p>Tisdag 10 november kl. 19–20 i <strong>Kulturrummet</strong>, Vallentuna Kulturhus — Per Wirtén samtalar utifrån boken <em>Hopp – Mot frihetens fiender</em>.</p>
      <p>Arrangörer: Åbybergskyrkans församling, Kultur Vallentuna, Studieförbundet Bilda och Bibliotek Vallentuna. Källa: <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-09-22-samtal-i-samtiden-hopp" target="_blank" rel="noopener">vallentuna.se</a>.</p>`,
  },
  "Linedance — Kickoff & gratis prova på": {
    body: `<p>Söndag 23 augusti i <strong>Rosendalsskolan Södras matsal</strong>, Teknikvägen 25 i Vallentuna — gratis kickoff inför höstens linedance-terminer med <a href="https://baramanvill.se/" target="_blank" rel="noopener">Bara man Vill</a>.</p>
      <ul>
        <li><strong>17:00–18:00</strong> — gratis prova på (ingen föranmälan)</li>
        <li><strong>ca 18:00–20:30</strong> — gemensam dans (blandade nivåer; häng på även utan förkunskaper)</li>
      </ul>
      <p>Fika finns; ta gärna med något att bjuda på. Mer: <a href="https://baramanvill.se/2026/07/24/kickoff-och-gratis-prova-pa-23-8/" target="_blank" rel="noopener">baramanvill.se</a>.</p>`,
  },
  "Frösunda skördemarknad": {
    body: `<p>Lördag 5 september kl. 11–14 vid <strong>Frösunda station</strong> — skördemarknad arrangerad av Frösunda Hembygdsförening och odlingsgruppen Sunda Frön. Liten, genuin skala: av grannar, för grannar.</p>
      <p>På plats bl.a. äppelsortbestämning (ta med 5 äpplen), korvgrillning med Frösunda SK, grönsaker, honung, sticklingar/perenner, stickat &amp; virkat, bakverk, loppis och hembygdsföreningens fika.</p>
      <p>Vill du sälja? Meddela gärna innan eller kom spontant — Swish och prisskyltade varor krävs. Bord i mån av plats. Info: <a href="https://www.hembygd.se/frosunda/activities/56301" target="_blank" rel="noopener">hembygd.se / Frösunda</a>.</p>`,
  },
  "Vallentuna Hockey Week": {
    body: `<p>4–12 september i Vallentuna Ishall (Parkvägen 3). Matcher bl.a. Vallentuna–Huddinge (4/9), AIK–BIK Karlskoga (9/9) och Hammarby-dubbel (12/9). Grill, öl och musik utomhus.</p>
      <p>Program och biljetter: <a href="https://hockeyweek.se/" target="_blank" rel="noopener">hockeyweek.se</a>.</p>`,
  },
  "Höstfest / Skördefest i Lindholmen": {
    body: `<p>Söndag 6 september kl. 11–15 — <strong>Höstfest / Skördefest</strong> i Lindholmen och Orkesta hembygdsgård (arrangör Orkesta hembygdsförening). <strong>Fri entré.</strong></p>
      <p>På plats: olika utställare, foodtruck Super Burger, café med Ljuvliga bakverk, ponnyridning, pilkastning, fiskdamm, lyckohjul — och korta föredrag inne i hembygdsgården (föredrag och café håller till inomhus).</p>
      <ul>
        <li>11:30 Linda — fönstertomater</li>
        <li>12:15 Andreas — invasiva växtarter</li>
        <li>13:00 Anna från <a href="/?verksamhet=mosters-goda">Mosters Goda</a> — mjölksyrade grönsaker</li>
        <li>13:45 Erik från Bällsta trädgård — äpplen och mustning</li>
        <li>14:30 Maija från Blomsterprakten Roslagen — beskärning av fruktträd</li>
      </ul>
      <p>Kalender: <a href="https://www.orkestahembygd.se/event" target="_blank" rel="noopener">orkestahembygd.se/event</a>.</p>`,
  },
  "Jano — Sylvia Vrethammar": {
    body: `<p>Söndag 20 september kl. 18:30 på <strong>Vallentuna Teater</strong> (Gymnasievägen 4B) — Sylvia Vrethammar med Jano. Café från 17:30 (servering via Triften).</p>
      <p>Biljetter: <a href="https://www.nortic.se/ticket/show/344818" target="_blank" rel="noopener">Nortic</a> · mer: <a href="https://jano.nu/" target="_blank" rel="noopener">jano.nu</a>.</p>`,
  },
  "Jano — Hans Backenroth Quartet": {
    body: `<p>Söndag 4 oktober kl. 18:30 på Vallentuna Teater — Hans Backenroth Quartet. Café från 17:30.</p>
      <p>Biljetter: <a href="https://www.nortic.se/ticket/show/344820" target="_blank" rel="noopener">Nortic</a> · <a href="https://jano.nu/" target="_blank" rel="noopener">jano.nu</a>.</p>`,
  },
  "Jano — Carin Lundin / Ronnie Gardiner": {
    body: `<p>Söndag 18 oktober kl. 18:30 — Carin Lundin / Ronnie Gardiner Quartet hos Jano på Vallentuna Teater. Café från 17:30.</p>
      <p>Biljetter: <a href="https://www.nortic.se/ticket/show/344861" target="_blank" rel="noopener">Nortic</a> · <a href="https://jano.nu/" target="_blank" rel="noopener">jano.nu</a>.</p>`,
  },
  "Jano — Johan Stengård Big Band": {
    body: `<p>Söndag 1 november kl. 18:30 — Johan Stengård Big Band på Vallentuna Teater. Café från 17:30.</p>
      <p>Biljetter: <a href="https://www.nortic.se/ticket/show/344862" target="_blank" rel="noopener">Nortic</a> · <a href="https://jano.nu/" target="_blank" rel="noopener">jano.nu</a>.</p>`,
  },
  "Jano — Miriam Aida": {
    body: `<p>Söndag 15 november kl. 18:30 — Miriam Aida (<em>Loving the Hero</em>) hos Jano. Café från 17:30.</p>
      <p>Biljetter: <a href="https://www.nortic.se/ticket/show/344915" target="_blank" rel="noopener">Nortic</a> · <a href="https://jano.nu/" target="_blank" rel="noopener">jano.nu</a>.</p>`,
  },
  "Jano — Vivian Buczek": {
    body: `<p>Söndag 29 november kl. 18:30 — Vivian Buczek (<em>Le Grand Michel</em>) hos Jano. Café från 17:30.</p>
      <p>Biljetter: <a href="https://www.nortic.se/ticket/show/344918" target="_blank" rel="noopener">Nortic</a> · <a href="https://jano.nu/" target="_blank" rel="noopener">jano.nu</a>.</p>`,
  },
  "Vallentuna Höstmarknad": {
    body: `<p>Lördag 19 september kl. 11–15 på <strong>Tuna Torg</strong> — säsongens skörd, lokala företag och höstmys i centrum.</p>
      <p>Arrangeras av Hemmaplan Media i samarbete med Vallentuna Centrum och Fastpartner. Info: <a href="https://hemmaplanmedia.se/event" target="_blank" rel="noopener">hemmaplanmedia.se/event</a>.</p>`,
  },
  "Julmarknad i Lindholmen": {
    body: `<p>Julmarknad i Orkesta Bygdegård 6 december kl. 11–15 med hantverk, lokala smaker och fika.</p>`,
  },
  "Vallentuna Julmarknad": {
    body: `<p>Lördag 12 december kl. 11–15 på <strong>Tuna Torg &amp; Torgpassagen</strong> — julstämning med glögg, hantverk och lokala delikatesser.</p>
      <p>Arrangeras av Hemmaplan Media i samarbete med Vallentuna Centrum och Fastpartner. Info: <a href="https://hemmaplanmedia.se/event" target="_blank" rel="noopener">hemmaplanmedia.se/event</a>.</p>`,
  },
  "Beredskapsveckan": {
    body: `<p>21–27 september 2026. Tema: <em>Du är en del av Sveriges totalförsvar</em>. Öppna aktiviteter i kalendern — fullt program på <a href="https://www.vallentuna.se/evenemang-och-upplevelser/beredskapsveckan/" target="_blank" rel="noopener">vallentuna.se</a>.</p>`,
  },
  "Medborgardialog — Kårsta": {
    body: `<p>Onsdag 23 september kl. 15–17 på Kårsta bibliotek. Prata beredskap med kommunens medarbetare.</p>`,
  },
  "Medborgardialog — Karby": {
    body: `<p>Torsdag 24 september kl. 15–17 på Karby bibliotek. Prata beredskap med kommunens medarbetare.</p>`,
  },
  "Tryggare Vallentuna-dagen": {
    body: `<p>Lördag 26 september kl. 11–15 på Tuna Torg — aktiviteter för hela familjen med lokala organisationer, polis och brandförsvar.</p>`,
  },
  "Brädspelskväll": {
    body: `<p>Onsdag 19 augusti kl. 18–21 i Orkesta Bygdegård Lindholmen. Gratis spelkväll för alla åldrar — se <a href="https://www.orkestahembygd.se/event" target="_blank" rel="noopener">orkestahembygd.se/event</a>.</p>`,
  },
  "Pub & musikquiz": {
    body: `<p>Lördag 17 oktober kl. 19–22 i Orkesta Bygdegård. Pub- och musikquiz — se <a href="https://www.orkestahembygd.se/event" target="_blank" rel="noopener">orkestahembygd.se/event</a>.</p>`,
  },
  "Lovbio: Nelly Rapp – Porten till underjorden": {
    body: `<p>Torsdag 29 oktober kl. 14:00–15:30 på <strong>Vallentuna Teater</strong> — lovbio med <em>Nelly Rapp – Porten till underjorden</em>, efter Martin Widmarks böcker.</p>
      <p>Arrangör: Tuna Bio / Kultur Vallentuna. Info: <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-09-22-lovbio-nelly-rapp---porten-till-underjorden" target="_blank" rel="noopener">vallentuna.se</a>.</p>`,
  },
  "Bio Halvåtta: Arkipelag": {
    body: `<p>Torsdag 29 oktober kl. 19:30–21:30 på <strong>Vallentuna Teater</strong> — <em>Arkipelag</em>, Alex Schulmans regidebut. Tre pappor följer med sina döttrar på en skolresa som spårar ur.</p>
      <p>Info: <a href="https://www.vallentuna.se/uppleva-och-gora/evenemang-och-motesplatser/evenemang/evenemang/2026-09-22-bio-halvatta-arkipelag" target="_blank" rel="noopener">vallentuna.se</a>.</p>`,
  },
  "Kulturlunch: Washoku med Yukiko Duke": {
    body: `<p>Onsdag 4 november kl. 12–13 i <strong>Kulturrummet</strong>, Vallentuna Kulturhus — Yukiko Duke om washoku, den traditionella japanska maten, och hur den speglar Japans historia.</p>
      <p>Källa: <a href="https://www.vallentuna.info/event/kulturlunch-washoku-den-traditionella-japanska-mat-20261104" target="_blank" rel="noopener">vallentuna.info</a>.</p>`,
  },
  "Hembygdstorsdag — Flygande tunnan": {
    body: `<p>Torsdag 5 november kl. 19–20 i <strong>Kulturrummet</strong>, Vallentuna Kulturhus. Lennart Berns berättar om SAAB:s flygplan 29, Flygande tunnan. Fri entré, ingen anmälan.</p>
      <p>Arrangör: Vallentuna Hembygdsförening och Kultur Vallentuna. <a href="https://www.hembygd.se/vallentuna/activities/57330" target="_blank" rel="noopener">hembygd.se</a>.</p>`,
  },
  "Filmvisning: Shrek": {
    body: `<p>Torsdag 19 november kl. 17–19 hos <strong>Orkesta hembygdsförening</strong>, Lindholmsvägen 245. Visning av den animerade filmen från 2001. Biljett 50 kr. Kiosk med korv, popcorn och dryck.</p>
      <p><a href="https://www.orkestahembygd.se/event/filmvisning" target="_blank" rel="noopener">orkestahembygd.se</a>.</p>`,
  },
  "Bio Halvåtta: Jävla karlar": {
    body: `<p>Torsdag 19 november kl. 19:30 på <strong>Vallentuna Teater</strong> — uppväxtfilm i regi av Jens Sjögren, efter Andrev Waldens roman. Biljetter från 120 kr.</p>
      <p><a href="https://nortic.se/ticket/event/85724" target="_blank" rel="noopener">Nortic</a>.</p>`,
  },
  "barnKUL: Hoppsan! med Teater Pero": {
    body: `<p>Lördag 21 november kl. 11:00–11:40 i <strong>Kulturrummet</strong>, Vallentuna Kulturhus. Familjeföreställning från 4 år med Teater Pero: komiska situationer och musik.</p>
      <p>Källa: <a href="https://www.vallentuna.info/event/barnkul-hoppsan-med-teater-pero-20261121" target="_blank" rel="noopener">vallentuna.info</a>.</p>`,
  },
  "The Family Jukebox – Varieté": {
    body: `<p>Lördag 21 november kl. 19:00–21:30 på <strong>Vallentuna Teater</strong>. Varieté som börjar i 1900-talets Oslo och landar i Telemark och på en kyrkogård i Vallentuna socken. Biljetter från 220 kr.</p>
      <p><a href="https://nortic.se/ticket/event/85768" target="_blank" rel="noopener">Nortic</a>.</p>`,
  },
  "Barnteater: Den fula ankungen": {
    body: `<p>Söndag 22 november kl. 14:00–14:30 hos <strong>Orkesta hembygdsförening</strong>, Lindholmsvägen 245. Dramalek och dockteater för barn 3–6 år i vuxet sällskap. Entré 50 kr.</p>
      <p><a href="https://www.orkestahembygd.se/event/barnteater-bockarna-bruse-pagta" target="_blank" rel="noopener">orkestahembygd.se</a>.</p>`,
  },
  "Scenfredag – Lowdown Saints": {
    body: `<p>Fredag 27 november kl. 19–21 på <strong>Caféscenen</strong> i Vallentuna Kulturhus — Scenfredag med Lowdown Saints. Ordinarie biljett 200 kr, medlem 150 kr.</p>
      <p>Arrangör: Vallentuna Bluesförening / Kultur Vallentuna. <a href="https://nortic.se/ticket/show/353484" target="_blank" rel="noopener">Nortic</a>.</p>`,
  },
  "Solgläntans julmarknad": {
    body: `<p>Lördag 28 november kl. 12–15 på <strong>Solgläntans kattpensionat och katthem</strong>, Grävelsta 16. Den årliga julmarknaden, lördagen före första advent: butiken Katt!Katt! är öppen, lokala hantverkare finns på plats, och det serveras glögg. Ett bra tillfälle att titta in till katterna också.</p>
      <p>Katthemmet: <a href="https://vallentunakattcenter.se/" target="_blank" rel="noopener">vallentunakattcenter.se</a>.</p>`,
  },
  "Saffransmysteriet": {
    body: `<p>Söndag 29 november kl. 13:00–13:45 i <strong>Vallentuna Kulturhus</strong>. Familjeföreställning från 4 år med LasseMajas detektivbyrå: saffranet till julen är stulet. Speltid cirka 45 minuter. Biljett 195 kr enligt arrangören.</p>
      <p>Arrangör: Teater Bristol. <a href="https://www.mynewsdesk.com/se/teater-bristol/events/saffransmysteriet-vallentuna-111121" target="_blank" rel="noopener">Teater Bristol</a>.</p>`,
  },
  "Hembygdstorsdag — Vallentuna på 60-talet": {
    body: `<p>Torsdag 3 december i <strong>Kulturrummet</strong>, Vallentuna Kulturhus. Eight Balls of Fire spelar 60-talslåtar från 18:30. Kl. 19 berättar Bengt Rundqvist om Vallentuna på 60-talet, utifrån sin nya bok. Fri entré.</p>
      <p><a href="https://www.hembygd.se/vallentuna/activities/57331" target="_blank" rel="noopener">hembygd.se</a>.</p>`,
  },
  "Bio Halvåtta: Wild Horse Nine": {
    body: `<p>Torsdag 10 december kl. 19:30 på <strong>Vallentuna Teater</strong> — dramakomedi av Martin McDonagh som utspelar sig under militärkuppen i Chile 1973. Biljetter från 120 kr.</p>
      <p><a href="https://nortic.se/ticket/event/85726" target="_blank" rel="noopener">Nortic</a>.</p>`,
  },
  "Julkonsert med Össeby kyrkokör": {
    body: `<p>Lördag 19 december kl. 18–19 i <strong>Kårsta kyrka</strong>. Össeby kyrkokörs årliga julkonsert. Fri entré.</p>
      <p>Arrangör: Össeby församling. <a href="https://www.vallentuna.info/event/julkonsert-med-osseby-kyrkokor-20261219" target="_blank" rel="noopener">vallentuna.info</a>.</p>`,
  },
  "Mellandagsblues 2026": {
    body: `<p>Söndag 27 december kl. 19–23 på <strong>Vallentuna Teater</strong>. Vallentuna bluesförening med Bluetonics, BB King Tribute, Bill Öhrström, Kenny Håkansson och Mikael Rickfors. Biljetter från 350 kr.</p>
      <p><a href="https://nortic.se/ticket/event/86685" target="_blank" rel="noopener">Nortic</a>.</p>`,
  },
};

export function upcomingEvents(todayISO, list = events) {
  return list.filter((e) => e.date >= todayISO).sort((a, b) => a.date.localeCompare(b.date));
}

/** Add n calendar days to an ISO date (YYYY-MM-DD), local noon to avoid DST edge cases. */
export function addDaysISO(iso, n) {
  const d = new Date(`${iso}T12:00:00`);
  d.setDate(d.getDate() + Number(n || 0));
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/**
 * Spotlight: events within `withinDays`, else the next `limit` overall.
 */
export function nearestEvents(list, todayISO, { withinDays = 7, limit = 3 } = {}) {
  const sorted = [...(list || [])]
    .filter((e) => e.date >= todayISO)
    .sort((a, b) => a.date.localeCompare(b.date));
  if (!sorted.length) return [];
  const end = addDaysISO(todayISO, withinDays);
  const soon = sorted.filter((e) => e.date <= end);
  return (soon.length ? soon : sorted).slice(0, limit);
}

const MONTH_SV = [
  "Januari",
  "Februari",
  "Mars",
  "April",
  "Maj",
  "Juni",
  "Juli",
  "Augusti",
  "September",
  "Oktober",
  "November",
  "December",
];

/** "2026-09" → "September" (append year when `showYear`). */
export function eventMonthLabel(ym, { showYear = false } = {}) {
  const m = Number(String(ym).slice(5, 7));
  const y = String(ym).slice(0, 4);
  if (!m || m < 1 || m > 12) return String(ym);
  const name = MONTH_SV[m - 1];
  return showYear ? `${name} ${y}` : name;
}

/**
 * Group sorted upcoming events into month buckets (YYYY-MM).
 * @returns {{ key: string, label: string, events: object[] }[]}
 */
export function groupEventsByMonth(list) {
  const sorted = [...(list || [])].sort((a, b) => a.date.localeCompare(b.date));
  const years = new Set(sorted.map((e) => String(e.date).slice(0, 4)));
  const showYear = years.size > 1;
  const groups = [];
  const byKey = new Map();
  for (const e of sorted) {
    const key = String(e.date).slice(0, 7);
    let g = byKey.get(key);
    if (!g) {
      g = { key, label: eventMonthLabel(key, { showYear }), events: [] };
      byKey.set(key, g);
      groups.push(g);
    }
    g.events.push(e);
  }
  return groups;
}

export function eventSlug(e) {
  return `${e.title}-${e.date}`
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
