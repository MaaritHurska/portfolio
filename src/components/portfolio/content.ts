export const jobTitles = [
  "AI-automaatio",
  "mobiilikehitys",
  "testausautomaatio",
  "web-kehitys",
] as const;

// Words wrapped in *asterisks* are rendered as italic serif emphasis.
export const hero = {
  label: "Hei, olen",
  firstName: "Maarit",
  lastName: "Hurskainen",
  tagline: "Rakennan ratkaisuja, joissa tekoäly tekee *oikeaa työtä*.",
  primaryCta: "Katso projektit",
  secondaryCta: "Tutustu minuun",
} as const;

export const about = {
  label: "Minusta",
  heading: "Uusi suunta.\nIntohimona *koodaaminen.*",
  paragraphs: [
    "Tein kymmenen vuotta töitä asiakaspalvelussa ja taloushallinnossa. Olin hyvä siinä, mutta jokin puuttui.",
    "Sitten kiinnostuin koodaamisesta ja löysin jotain, mitä en ollut aiemmin kokenut. Halun ymmärtää, miten jokin toimii. Ei vain käyttää sitä.",
    "Ohjelmoinnissa minua kiehtoo se, ettei koskaan tule valmiiksi. Aina on jotain uutta opittavaa, kokeiltavaa ja rakennettavaa. Uppoudun helposti kiinnostavaan projektiin tuntikausiksi ja huomaan illalla olevani edelleen täynnä energiaa. Rakastan sitä hetkeä, kun pitkään mietityttänyt asia vihdoin loksahtaa paikalleen.",
    "Tekoälyssä minua kiehtoo ennen kaikkea se, mitä se mahdollistaa. Ideoita, jotka aiemmin tuntuivat saavuttamattomilta, ja enemmän aikaa sille mikä oikeasti merkitsee. Haluan nähdä maailman, jossa ihmisten aika ei kulu toistuviin rutiineihin vaan jää tilaa luovuudelle ja merkitykselliselle työlle. Siksi jatkan opintojani OAMKissa AI liike-elämässä -ohjelmassa tammikuussa 2027.",
    "En esitä olevani valmis. Olen utelias tekijä, jolla on kymmenen vuotta kokemusta ihmisten kanssa työskentelystä ja halu rakentaa uusia ratkaisuja teknologian avulla.",
    "Koodin ulkopuolella valokuvaan, maalaan ja pelaan shakkia. Luovuus ja uteliaisuus kulkevat mukanani kaikessa.",
  ],
  english:
    "I'm a career changer with ten years in customer service and finance. I found a genuine passion for programming and I'm fascinated by AI's potential, not as a buzzword, but as a tool that gives people more time for meaningful work.",
  badge: "Valmistunut 2026",
  photoAlt: "Maarit Hurskainen",
} as const;

export const sectionCopy = {
  skills: {
    label: "Taidot",
    title: "Mitä *osaan*",
    intro: "",
  },
  ai: {
    label: "TEKOÄLY & TULEVAISUUS",
    title: "Vähemmän rutiinia. Enemmän mahdollisuuksia.",
    intro:
      "Tekoäly kiinnostaa minua, koska se voi muuttaa paitsi työn tekemistä myös sitä, mihin ihmiset pystyvät.",
  },
  timeline: {
    label: "Polku",
    title: "Opinnot ja *kokemus*",
    education: "Opinnot",
    work: "Työ",
  },
  projects: {
    label: "Projektit",
    title: "Asioita, joita olen *rakentanut*",
    intro: "Sovelluksia, pelejä ja verkkosivuja — osa työksi, osa ilosta.",
    open: "Avaa",
    readMore: "Lue lisää",
  },
  contact: {
    label: "Yhteys",
    title: "Jutellaan!",
    text: "Haluan olla mukana kehittämässä uusia tapoja hyödyntää teknologiaa. Etsin mahdollisuuksia AI-automaation, ohjelmistokehityksen tai testauksen parista – Joensuusta tai etänä.",
    emailButton: "Sähköposti",
    location: "Joensuu",
    footer: "© 2026 Maarit Hurskainen · Tehty käsin, teen ja kärsivällisyyden voimalla",
  },
  nav: { cta: "Ota yhteyttä", menuLabel: "Päävalikko" },
} as const;

export const navLinks = [
  { href: "#minusta", label: "Minusta" },
  { href: "#projektit", label: "Projektit" },
  { href: "#taidot", label: "Taidot" },
  { href: "#polku", label: "Polku" },
] as const;

export const skillGroups = [
  {
    title: "AI & automaatio",
    tone: "peach",
    skills: ["OpenAI API", "Claude", "Python", "RAG-haku", "LangChain", "Prompt-suunnittelu"],
  },
  {
    title: "Mobiilikehitys & web",
    tone: "sage",
    skills: ["Flutter", "React", "JavaScript", "TypeScript", "HTML & CSS", "Git"],
  },
  {
    title: "Testausautomaatio",
    tone: "peach",
    skills: [
      "Robot Framework",
      "Playwright",
      "Manuaalinen testaus",
      "Testitapaukset",
      "Bugiraportointi",
    ],
  },
  {
    title: "IT-tuki",
    tone: "sage",
    skills: ["Windows", "Microsoft 365", "Verkot", "Käyttäjätuki"],
  },
] as const;

export const aiPoints = [
  {
    title: "Oppiminen ilman vanhoja rajoja",
    text: "Uusien taitojen opettelu ja omien ideoiden toteuttaminen tulee mahdolliseksi yhä useammalle.",
  },
  {
    title: "Ihmisille aikaa tärkeämpään",
    text: "Automaatio voi vapauttaa meidät toistuvista tehtävistä ja antaa tilaa työlle, jossa ihmisen osaaminen todella näkyy.",
  },
  {
    title: "Kokeilemalla ymmärrykseen",
    text: "Tutkin tekoälyn mahdollisuuksia käytännössä, esimerkiksi RAG-ratkaisuilla ja OpenAI API:lla.",
  },
  {
    title: "Teknologia ihmisen puolella",
    text: "Tekoälyn pitää auttaa ihmisiä. Vastuu, harkinta ja kriittinen ajattelu kuuluvat edelleen ihmiselle.",
  },
] as const;

export const timeline = [
  {
    period: "2027 –",
    title: "OAMK — AI liike-elämässä",
    kind: "education",
    subtitle: "Oulun ammattikorkeakoulu, tradenomi",
    text: "Tekoäly ja automaatio liiketoiminnan kehittämisessä. Alkaa tammikuussa 2027.",
  },
  {
    period: "2024 – 2026",
    title: "Riveria ICT",
    kind: "education",
    subtitle: "Tieto- ja viestintätekniikan perustutkinto",
    text: "",
  },
  {
    period: "2025",
    title: "Työharjoittelu",
    kind: "work",
    subtitle: "IT-tuki ja testaus",
    text: "Automaatiotestaus Robot Frameworkilla. AI-pohjaisia botteja OpenAI API:lla.",
  },
  {
    period: "Ennen 2024",
    title: "Aiempi työkokemus",
    kind: "work",
    subtitle: "Asiakaspalvelu",
    text: "Yli 10 vuotta asiakaspalvelussa. Ongelmanratkaisu, selkeä viestintä, rauhallisuus paineen alla.",
  },
] as const;

export const projects = [
  {
    title: "Tämä sivusto",
    kind: "Portfolio",
    text: "Lämmin, käsintehdyn tuntuinen portfolio, joka näyttää minulta eikä mallipohjalta.",
    tags: ["React", "TypeScript", "Tailwind"],
    href: null,
    detailHref: "/portfolio",
  },
  {
    title: "Revansklubben",
    kind: "Flutter-sovellus · Firebase",
    text: "Mobiilisovellus tietovisaklubille. iOS ja selain. Kutsukoodijärjestelmä, reaaliaikainen data, automaattisesti testatut tietoturvasäännöt. Viety App Store -reviewiin asti.",
    tags: ["Flutter", "Dart"],
    href: null,
    detailHref: "/revansklubben",
  },
  {
    title: "Kindgarden World",
    kind: "Selainpeli · React · Vite",
    text: "Joulukalenteripeli, jossa jokainen luukku kasvattaa talvipuutarhaa hyvällä teolla. Kaksikielinen, selainpohjainen, ei palvelinriippuvuuksia.",
    tags: ["JavaScript", "Pelisuunnittelu", "Kuvitus"],
    href: "https://kindgardenworld.com",
    detailHref: "/kindgarden",
  },
  {
    title: "AI-chatbot",
    kind: "Tekoälyprojekti · Python · OpenAI",
    text: "RAG-pohjainen botti, joka hakee vastauksia dokumenteista. Projekti opetti, miten aineiston rakenne vaikuttaa vastausten tarkkuuteen — ja miksi pelkkä API-kutsu ei riitä.",
    tags: ["Tekoäly", "Kehotteet"],
    href: null,
    detailHref: null,
  },
  {
    title: "WOW! Siivous",
    kind: "Yrityksen verkkosivut",
    text: "Selkeät ja raikkaat verkkosivut siivousyritykselle — helppo löytää palvelut ja ottaa yhteyttä.",
    tags: ["Web-suunnittelu", "HTML & CSS"],
    href: "https://wowsiivous.fi",
    detailHref: null,
  },
] as const;

export const contact = {
  email: "maarit.hurskainen@icloud.com",
  linkedin: "https://www.linkedin.com/in/maarit-hurskainen-8a227b335/",
  github: "https://github.com/MaaritHurska/maarithurska.github.io",
} as const;

// Project detail page: /kindgarden
export const kindgarden = {
  meta: {
    title: "Kindgarden World — Maarit Hurskainen",
    description:
      "Hyvän teon joulukalenteri ideasta julkaisuun kuukaudessa – tekoälyn kanssa, mutta omilla päätöksillä.",
  },
  back: "← Takaisin portfolioon",
  hero: {
    label: "Projekti",
    title: "Kindgarden World",
    subtitle: "Ideasta julkaisuun kuukaudessa – tekoälyn kanssa, mutta omilla päätöksillä.",
    primary: {
      label: "Avaa joulukalenteri",
      href: "https://hyvan-teon-joulukalenteri.netlify.app",
    },
    secondary: { label: "Kindgarden World", href: "https://kind-garden-world.netlify.app" },
    meta: [
      "Roolini: tuoteomistaja, suunnittelija, sisällöntuottaja ja testaaja",
      "Teknologiat: React · TypeScript · Vite · PWA · Netlify · Playwright · Vitest",
    ],
  },
  intro:
    "Selainpohjainen joulukalenteri, jossa jokainen pieni hyvä teko tuo talviseen japanilaiseen puutarhaan valoa. Jouluaattona puutarha on valmis. Kaksikielinen (fi/en), toimii ilman palvelinta ja ilman verkkoa, ja sen voi lisätä puhelimen aloitusnäyttöön.",
  background: {
    label: "Tausta",
    title: "Lähtökohta",
    text: "Halusin tehdä pelin, joka saa tekemään hyvää oikeassa elämässä – ilman kilpailua, pisteitä tai syyllisyyttä. Marraskuun alussa suunnittelin hyvän teon puutarhaa App Storeen. Kesken työn syntyi idea: sama ajatus joulukalenterina, valmiina 1.12.",
  },
  progress: {
    label: "Aikajana",
    title: "Miten projekti *eteni*",
    steps: [
      {
        date: "2.–23.11.",
        title: "Perusta",
        text: "Määrittelin pelin periaatteet ja kategoriat, valitsin japanilaisen puutarhan teeman ja kokosin testaajat. Rakensimme puutarhapelin demon ja ensimmäisen testikierroksen.",
      },
      {
        date: "26.11.",
        title: "Joulukalenterin idea",
        text: "Kokeilin useita malleja ja valitsin kahden maalauksen paljastuksen: tyhjä talvipuutarha, jonka alta jokainen teko paljastaa palan valmista joulupuutarhaa.",
      },
      {
        date: "27.–29.11.",
        title: "Julkinen versio",
        text: "Päätin tehdä oman julkisen sivun ilman kirjautumista. Tietosuoja suunniteltiin alusta asti: tiedot pysyvät pelaajan omassa laitteessa.",
      },
      {
        date: "30.11.",
        title: "Tehtävien hionta ja julkaisu",
        text: "Kävin kaikki tehtävät läpi ja karsin ne, jotka voisivat tuntua pahalta tai vaatia paljon.",
      },
      {
        date: "1.–2.12.",
        title: "Kalenteri aukeaa",
        text: "Testaajien ja omien havaintojeni pohjalta korjattiin mobiilinäkymä, asennusohje, arvonta ja visuaaliset yksityiskohdat.",
      },
      {
        date: "3.12.",
        title: "Vakaa versio",
        text: "Koodi siivottiin, ja jokaisen julkaisun alla on nyt automaattiset testit ja kuvavertailu.",
      },
    ],
  },
  decisions: {
    label: "Valinnat",
    title: "Päätöksiä, joista olen *ylpeä*",
    items: [
      {
        title: "Ei syyllisyyttä",
        text: "Poistin tehtävät, jotka olettavat jotain pelaajasta tai voivat herättää ikäviä tunteita. Tilalle kiitollisuutta ja pieniä, helppoja tekoja.",
      },
      {
        title: "Kasvokkain, ei etänä",
        text: "Peli ohjaa tekemään hyvää oikeille ihmisille, ei ruudun kautta.",
      },
      {
        title: "Myös yksin pelaavalle",
        text: "Kun kysyin, miltä peli tuntuu yksinäisestä ihmisestä, huomasimme, että moni teko vaatii läheisiä. Siksi pelissä on tila, jossa tehtävät eivät muistuta siitä, mitä puuttuu.",
      },
      {
        title: "Itselle kuuluu myös hyvää",
        text: "Joulun alla kalenteri ohjaa pysähtymään: talvipäivänseisauksena ulos valoon, aatonaattona karsimaan tehtävälistaa, jouluaattona antamaan keskeneräisen odottaa.",
      },
      {
        title: "Yllätys suojataan",
        text: "Valmista puutarhaa ei näy missään ennen kuin pelaaja on sen ansainnut. Automaattinen testi estää sen vuotamisen.",
      },
    ],
  },
  roles: {
    label: "Yhteistyö",
    title: "Työnjako",
    me: "Minä",
    ai: "Tekoäly",
    rows: [
      [
        "Idea, periaatteet ja kaikki tuotepäätökset",
        "Vaihtoehdot ja suunnitelmat päätösten tueksi",
      ],
      ["Tehtävien lopullinen valinta ja kieliasu", "Sisältöluonnokset ja käännökset"],
      ["Kuvien ideointi ja valinta", "Kuvien tuottaminen (Gemini, ChatGPT, Lovable)"],
      [
        "Testaus puhelimilla, vikojen löytäminen",
        "Koodi, automaattiset testit ja julkaisut (Claude Code)",
      ],
      ["Testaajat, palaute ja markkinointi", "Ohjeet ja tarkistuslistat"],
    ],
  },
  learnings: {
    label: "Oivallukset",
    title: "Mitä *opin*",
    items: [
      "Tekoäly on nopea, mutta laatu syntyy päätöksistä. Moni ratkaiseva korjaus lähti siitä, että katsoin peliä pelaajan silmin.",
      "Yksi muutos kerrallaan. Opin pilkkomaan työn pieniin, testattuihin vaiheisiin ja pyytämään siivouksen ajoissa.",
      "Testit ja kuvavertailu suojaavat. Automaattiset testit paljastavat sivuvaikutukset ennen kuin pelaajat näkevät ne.",
      "Dokumentointi kannattaa. Kun päätökset kirjataan jatkuvasti, tekoäly pystyy jatkamaan työtä keskustelusta toiseen.",
      "Pienet sanat ratkaisevat. *Ei nyt* ainoana painikkeena ohjaa jättämään asian tekemättä; *Selvä* ohjaa eteenpäin.",
    ],
  },
  stats: [
    { value: "~1 kuukausi", label: "ideasta julkaisuun" },
    { value: "24 luukkua", label: "92 hyvää tekoa" },
    { value: "300+", label: "automaattista testiä" },
    { value: "0", label: "palvelimia, kirjautumisia tai evästeitä" },
  ],
  statsLabel: "Luvut",
} as const;

// Project detail page: /revansklubben
// Keep the facts straight: the app is not in the App Store, and there is no Android version
// (the web app was chosen instead).
export const revansklubben = {
  meta: {
    title: "Revansklubben — Maarit Hurskainen",
    description: "Flutter-sovellus kolmen App Store -hylkäyksen kautta web-sovellukseksi.",
  },
  back: "← Takaisin",
  hero: {
    label: "Projekti",
    title: "Revansklubben",
    subtitle: "Flutter-sovellus kolmen App Store -hylkäyksen kautta web-sovellukseksi.",
    webApp: { label: "Avaa web-versio", href: "https://revansklubben-dev.web.app/" },
    techLabel: "Teknologiat",
    tech: ["Flutter", "Firebase Auth", "Firestore", "Riverpod", "Jest", "Firebase Emulator"],
  },
  intro:
    "Revansklubben on mobiilisovellus tietovisaklubin pisteiden ja peli-iltojen seurantaan. Rakensin sen AI-avusteisesti: vastasin kaikista päätöksistä, testauksesta ja julkaisuprosessista. Tekoäly kirjoitti koodin, minä ymmärsin sen ja päätin mitä tehdään.",
  features: {
    label: "Sovellus",
    title: "Mitä sovellus tekee",
    text: "Jäsenet liittyvät kutsukoodilla ja kirjautuvat henkilökohtaisesti. Sovellus hallinnoi peli-iltoja, kierroskohtaista pisteiden kirjausta ja automaattista pistelaskentaa. Kausikohtaiset tulostaulut ja animoitu pistemäärän palaute. Toimii iOS:llä ja selaimessa.",
  },
  progress: {
    label: "Aikajana",
    title: "Projektin *kulku*",
    steps: [
      {
        date: "Ennen 20.8.2026",
        title: "Sovellus rakennettu",
        text: "Flutter, Firebase Auth, Firestore, Riverpod, kutsukoodijärjestelmä. Ensimmäinen build App Store Connectiin.",
      },
      {
        date: "21.8.2026",
        title: "1. hylkäys",
        badge: "Hylkäys",
        text: "Kuvakaappauksissa näkyi vain kirjautumissivu. Apple tulkitsi sovelluksen organisaation sisäiseksi. Perustelukirje, Firestore-tietoturva perusteellisesti uuteen — viisi aukkoa suljettu, seitsemän automaattitestiä kirjoitettu.",
      },
      {
        date: "31.8.–1.9.2026",
        title: "2. hylkäys",
        badge: "Hylkäys",
        text: "Apple vaati tilin poisto-toiminnon. Testasin poiston käsin — löysin Firestore-säännön virheen, jonka sekä Claude että Claude Code olivat pitäneet toimivana.",
      },
      {
        date: "3.9.2026",
        title: "3. hylkäys",
        badge: "Hylkäys",
        text: "Apple: käyttäjäkunta liian suppea App Storeen. Ehdotus: Ad Hoc tai web-sovellus. Valitsin web-sovelluksen.",
      },
      {
        date: "Syyskuu 2026",
        title: "Web-versio",
        text: "Flutter Web, Firebase Hosting, käyttöohje klubilaisille. Sovellus julkaistu ja käytössä.",
      },
    ],
  },
  ownWork: {
    label: "Oma osuus",
    title: "Mitä tein *itse*",
    items: [
      {
        title: "Testaus",
        text: "Testasin tilin poiston käsin ja löysin Firestore-säännön virheen, jonka tekoäly oli pitänyt toimivana. Tärkein yksittäinen löytö projektissa.",
      },
      {
        title: "Päätökset",
        text: "Kaikki tuotepäätökset: ulkoasu, App Store Connect, jakelutapa, web-siirtymä.",
      },
      {
        title: "Julkaisuprosessi",
        text: "Kolme hylkäyskierrosta, Applen vastaukset, buildit ja kuvakaappaukset.",
      },
      {
        title: "Laadunvarmistus",
        text: "Tekstien johdonmukaisuus tarkistettu ennen jokaista lähetystä.",
      },
    ],
  },
  statsLabel: "Luvut",
  stats: [
    { value: "3", label: "App Store -hylkäystä" },
    { value: "5", label: "Firestore-korjausta" },
    { value: "7/7", label: "automaattitestiä" },
    { value: "2 alustaa", label: "iOS · web" },
  ],
} as const;

// Project detail page: /portfolio (the site itself is the demo, so no external links)
export const portfolioPage = {
  meta: {
    title: "Portfolio — Maarit Hurskainen",
    description: "Henkilökohtainen portfolio — rakennettu AI-avusteisesti alusta loppuun.",
  },
  back: "← Takaisin",
  hero: {
    label: "Projekti",
    title: "Portfolio",
    subtitle: "Henkilökohtainen portfolio — rakennettu AI-avusteisesti alusta loppuun.",
    techLabel: "Teknologiat",
    tech: ["React", "Vite", "TypeScript", "Lovable", "Claude", "GitHub Pages"],
  },
  intro:
    "Portfolio rakennettiin iteratiivisesti: sisältö, suunta ja teknologia muuttuivat matkan varrella. Tärkein päätös ei ollut tekninen — se oli valita yksi selkeä ammatillinen viesti kahden kilpailevan profiilin sijaan.",
  progress: {
    label: "Aikajana",
    title: "Projektin *kulku*",
    steps: [
      {
        title: "Lähtötilanne",
        text: "Staattinen HTML/CSS/JS-sivu GitHub Pagesissa. Dark-teema, CSS-muuttujat. Toimiva pohja, mutta epäselvä viesti.",
      },
      {
        title: "Sisällön päivitys",
        text: "OAMK-hyväksyntä ja Kindgarden World lisätty. Samalla tunnistettiin ongelma: sivu näytti kahta eri ammattilaisprofiilia yhtä aikaa.",
      },
      {
        title: "Strateginen valinta",
        text: "Kysymys: mikä minä oikein olen rekrytoijan mielestä? Vastaus: AI-automaatio pääviestiksi. Kaikki tekstit kirjoitettiin uudelleen tämän päätöksen ympärille.",
      },
      {
        title: "Redesign",
        text: "Lovable-työkalulla sivu muutettiin React-projektiksi. Editorial-tyyli: rohkea typografia, animaatiot, dynaamisempi ilme.",
      },
      {
        title: "Projektisivut",
        text: "Claude Code -prompteilla luotiin erilliset sivut Kindgarden Worldille ja Revansklubbenille. TanStack Router -reititys.",
      },
      {
        title: "Tänään",
        text: "Portfolio julki. Kolme projektisivua, yksi selkeä viesti.",
      },
    ],
  },
  ownWork: {
    label: "Oma osuus",
    title: "Mitä tein *itse*",
    items: [
      {
        title: "Sisältöstrategia",
        text: "Päätin mitä jätetään pois. Luova puoli, help desk, epäselvät roolit — kaikki pois. Yksi viesti: AI-automaatio ja liiketoimintahyöty.",
      },
      {
        title: "Tekstit",
        text: "Kirjoitin About-tekstin useaan kertaan. Tavoite: alanvaihtajan tarina ilman AI-kliseitä. Ei kaksoispisteitä, ei pitkiä ajatusviivoja.",
      },
      {
        title: "Teknologiavalinnat",
        text: "Valitsin Lovablen redesigniin, TanStack Routerin projektisivuihin ja Claude Coden komponenttien rakentamiseen.",
      },
      {
        title: "Iterointi",
        text: "Jokainen sivu käytiin läpi useaan kertaan. Tekniset valinnat, tekstit ja visuaalinen ilme tarkistettiin erikseen.",
      },
    ],
  },
  statsLabel: "Luvut",
  stats: [
    { value: "3", label: "projektisivua" },
    { value: "1", label: "selkeä viesti" },
    { value: "2", label: "teknologiasukupolvea (HTML→React)" },
    { value: "∞", label: "iterointikierrosta" },
  ],
} as const;
