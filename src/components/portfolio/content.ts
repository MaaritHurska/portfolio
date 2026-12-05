export const jobTitles = ["AI-automaatio", "tuoteajattelu", "käytännön toteutus"] as const;

// Words wrapped in *asterisks* are rendered as italic serif emphasis.
export const hero = {
  label: "Hei, olen",
  firstName: "Maarit",
  lastName: "Hurskainen",
  statement: "En vain rakenna ratkaisuja. Mietin, *miksi* ne kannattaa rakentaa.",
  subtitle:
    "Yhdistän käyttäjän tarpeet, liiketoiminnan ja teknologian. Minua kiinnostaa löytää ongelmia, joihin AI ja automaatio voivat tuoda todellista hyötyä – ja viedä ideat käytännön toteutukseen.",
  primaryCta: "Katso projektit",
  secondaryCta: "Tutustu minuun",
} as const;

export const about = {
  label: "Minusta",
  heading: "Uusi suunta.\nKohti *automaatiota.*",
  paragraphs: [
    "Tein kymmenen vuotta töitä asiakaspalvelussa ja taloushallinnossa. Olin hyvä siinä, mutta jokin puuttui.",
    "Kun aloin opetella koodaamista, löysin jotain, mitä en ollut aiemmin kokenut. Halusin ymmärtää, miten asiat toimivat, enkä vain käyttää niitä. Uppoudun helposti kiinnostavaan ongelmaan tuntikausiksi. Paras hetki on se, kun pitkään mietityttänyt asia vihdoin loksahtaa paikalleen.",
    "Tekoälyssä ja automaatiossa minua kiinnostaa eniten käytännön hyöty. Kun toistuvat rutiinit hoituvat koneella, ihmisille jää aikaa työhön, jossa heidän osaamisensa oikeasti näkyy. Harjoittelussa tein ensimmäiset AI-botit OpenAI API:lla ja automaatiotestejä Robot Frameworkilla. Sen jälkeen halusin oppia lisää.",
    "Siksi aloitan tammikuussa 2027 AI liike-elämässä -opinnot OAMKissa. Haluan ymmärtää, miten tekoälystä ja automaatiosta saadaan yritykselle oikeaa hyötyä.",
    "En ole vielä valmis asiantuntija. Olen utelias oppija, jolla on kymmenen vuotta kokemusta ihmisten kanssa työskentelystä ja halu rakentaa ratkaisuja, jotka helpottavat heidän työtään.",
  ],
  english:
    "I'm a career changer with ten years in customer service and finance. Programming turned into a real interest, and AI automation is where I want to grow. I'm drawn to it as a practical tool for taking repetitive work off people's desks.",
  approach: {
    heading: "Ajattelen kokonaisuuksia, rakennan ratkaisuja",
    paragraphs: [
      "Minua ei kiinnosta pelkästään se, miten jokin teknisesti toteutetaan. Haluan ymmärtää, kenelle sitä rakennetaan, mitä ongelmaa sillä ratkaistaan ja millainen lopputulos on oikeasti hyödyllinen.",
      "Omissa projekteissani olen päässyt yhdistämään ideointia, suunnittelua, teknistä toteutusta, testausta ja laadunvarmistusta. Olen huomannut viihtyväni erityisesti siinä vaiheessa, kun irrallisista ideoista pitää muodostaa toimiva kokonaisuus.",
      "Hyödynnän tekoälyä rakentamisen apuna, mutta en ulkoista sille ajattelua. Testaan, kyseenalaistan ja tarkistan. Teknologia on parhaimmillaan silloin, kun se auttaa tekemään jotain aidosti hyödyllistä.",
    ],
  },
  badge: "Valmistunut 2026",
  photoAlt: "Maarit Hurskainen",
} as const;

export const sectionCopy = {
  process: {
    label: "Työtapa",
    title: "Miten *työskentelen?*",
  },
  skills: {
    label: "Taidot",
    title: "Työkalut ja *teknologiat*",
    intro:
      "Työkaluja, joita olen käyttänyt opinnoissa, harjoittelussa ja omissa projekteissa. Osa on jo arkikäytössä, osan kanssa olen vasta alussa.",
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
    intro: "Sovelluksia, pelejä ja verkkosivuja. Useimmissa olen käyttänyt tekoälyä työn apuna.",
    open: "Avaa",
    readMore: "Lue lisää",
  },
  contact: {
    label: "Yhteys",
    title: "Jutellaanko?",
    paragraphs: [
      "Olen luova ongelmanratkaisija. Innostun uusista ideoista, haastavista kysymyksistä ja siitä, kun löydän tavan tehdä asioita paremmin.",
      "Haluan päästä kehittämään ratkaisuja, joista on oikeaa hyötyä ihmisille ja yrityksille. Minua kiinnostavat erityisesti tekoälyn hyödyntäminen, automaatio ja prosessien kehittäminen. Myös ohjelmistokehitys ja testaus tarjoavat kiinnostavia mahdollisuuksia ongelmien selvittämiseen ja toimivien ratkaisujen rakentamiseen.",
      "Etsin uusia mahdollisuuksia Joensuusta tai etänä. Olisiko meillä jotain kiinnostavaa ratkaistavana yhdessä?",
    ],
    emailButton: "Sähköposti",
    location: "Joensuu",
    footer: "© 2026 Maarit Hurskainen · Tehty tekoälyn avulla, teen ja kärsivällisyyden voimalla",
  },
  nav: { cta: "Ota yhteyttä", menuLabel: "Päävalikko" },
} as const;

export const navLinks = [
  { href: "#minusta", label: "Minusta" },
  { href: "#projektit", label: "Projektit" },
  { href: "#taidot", label: "Taidot" },
  { href: "#polku", label: "Polku" },
] as const;

export const processSteps = [
  {
    n: "01",
    title: "Ymmärrän ongelman",
    text: "Kenen tarpeesta on kyse ja mitä oikeasti halutaan ratkaista?",
  },
  { n: "02", title: "Näen mahdollisuudet", text: "Miten teknologia tai AI voisi auttaa?" },
  { n: "03", title: "Rakennan ja kokeilen", text: "Vien idean käytäntöön, testaan ja kehitän." },
  {
    n: "04",
    title: "Varmistan laadun",
    text: "Tarkistan, että ratkaisu toimii ja palvelee tarkoitustaan.",
  },
] as const;

export const skillGroups = [
  {
    title: "AI ja automaatio",
    tone: "peach",
    skills: ["OpenAI API", "Claude", "Python", "RAG", "LangChain", "Prompt-suunnittelu"],
  },
  {
    title: "Ohjelmistokehitys",
    tone: "sage",
    skills: ["Flutter", "React", "JavaScript", "TypeScript", "HTML", "CSS", "Git"],
  },
  {
    title: "Testaus ja laadunvarmistus",
    tone: "peach",
    skills: [
      "Robot Framework",
      "Playwright",
      "Manuaalinen testaus",
      "Testitapaukset",
      "Bugiraportointi",
    ],
  },
] as const;

export const timeline = [
  {
    period: "2027–",
    title: "OAMK, AI liike-elämässä",
    kind: "education",
    subtitle: "Oulun ammattikorkeakoulu, tradenomi",
    text: "Tekoäly ja automaatio liiketoiminnan kehittämisessä. Alkaa tammikuussa 2027.",
  },
  {
    period: "2024–2026",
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
    subtitle: "Asiakaspalvelu ja taloushallinto",
    text: "Kymmenen vuotta asiakaspalvelussa ja taloushallinnossa. Opin ratkaisemaan ongelmia, viestimään selkeästi ja pysymään rauhallisena kiireessä.",
  },
] as const;

export const projects = [
  {
    title: "Kindgarden World",
    kind: "Selainpeli · React · Vite",
    text: "Entä jos joulukalenterin luukut avaisivatkin hyvän mielen tekoja? Kindgarden World on pieni maailma, joka kasvaa jokaisesta hyvästä teosta. Suunnittelin pelin ideasta käyttökokemukseen ja vein sen julkaisuun kuukaudessa tekoälyä rakennuskumppanina hyödyntäen.",
    tags: ["React", "Vite", "TypeScript", "PWA"],
    href: "https://kindgardenworld.com",
    detailHref: "/kindgarden",
  },
  {
    title: "Revansklubben",
    kind: "Flutter-sovellus · Firebase",
    text: "Kolme App Store -hylkäystä. Viisi tietoturvakorjausta. Lopulta toimiva web-sovellus. Rakensin tietovisaklubille sovelluksen ja opin, miksi toimivuus pitää todentaa — ei vain luottaa siihen, että koodi näyttää oikealta.",
    tags: ["Flutter", "Dart"],
    href: null,
    detailHref: "/revansklubben",
  },
  {
    title: "AI-asiakas\u00ADpalvelu\u00ADagentti",
    kind: "Tekoälyprojekti · Python · OpenAI",
    text: "Entä jos yrityksen asiakkaat voisivat saada vastaukset yleisimpiin kysymyksiinsä heti, ilman odottelua? Rakensin itsenäisesti AI-agentin, joka hakee vastaukset yrityksen omista dokumenteista ja FAQ-tiedoista.",
    tags: ["Python", "FastAPI", "LangChain", "OpenAI API", "RAG"],
    href: null,
    detailHref: "/ai-agentti",
  },
  {
    title: "WOW! Siivous",
    kind: "Yrityksen verkkosivut",
    text: "Miten pieni siivousyritys erottuu verkossa? Suunnittelin yritykselle nimen, brändi-ilmeen ja verkkosivut. Kehitin sivustoa edelleen selkeyttämällä palveluita, yhteydenottoa ja hakukonenäkyvyyttä.",
    tags: ["Web-suunnittelu", "HTML & CSS"],
    href: "https://wowsiivous.fi",
    detailHref: "/wowsiivous",
  },
  {
    title: "Tämä sivusto",
    kind: "Portfolio",
    text: "Miten kertoa omasta osaamisesta tavalla, joka tuntuu aidosti omalta? Lähdin tarkastelemaan projektejani ja ammatillista taustaani uudesta näkökulmasta. Uudistin portfolion sisällön, rakenteen ja visuaalisen ilmeen niin, että kokonaisuus kuvastaa paremmin sitä, kuka olen tekijänä ja mihin haluan kehittyä.",
    tags: ["React", "TypeScript", "Tailwind"],
    href: null,
    detailHref: "/portfolio",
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
        title: "Peli, joka kutsuu ulos ruudusta",
        text: "Peli kannustaa tekemään hyvää oikeassa maailmassa.",
      },
      {
        title: "Myös yksin pelaavalle",
        text: "Kun kysyin, miltä peli tuntuu yksinäisestä ihmisestä, huomasimme, että moni teko vaatii läheisiä. Siksi pelissä on tila, jossa tehtävät eivät muistuta siitä, mitä puuttuu.",
      },
      {
        title: "Itselle kuuluu myös hyvää",
        text: "Joulun lähestyessä kalenteri muistuttaa pysähtymään ja olemaan lempeä myös itselleen. Kaikkea ei tarvitse ehtiä, eikä kaiken tarvitse olla valmista. Joskus tärkein hyvä teko on antaa itselleen lupa hengähtää.",
      },
      {
        title: "Yllätys säilyy loppuun asti",
        text: "Puutarhan lopullinen ilme paljastuu vasta oikealla hetkellä. Automaattinen testi varmistaa, ettei yllätys paljastu etukäteen.",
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
      ["Kuvien ideointi ja valinta", "Kuvien tuottaminen (Gemini, Lovable)"],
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
    subtitle: "Oman ammatillisen suunnan kirkastaminen ja tekemisen näkyväksi tekeminen.",
    techLabel: "Teknologiat",
    tech: ["React", "Vite", "TypeScript", "Lovable", "Claude", "GitHub Pages"],
  },
  intro:
    "Uudistin portfolioni rakenteen, sisällön ja visuaalisen ilmeen. Tavoitteena oli löytää omaa osaamistani yhdistävä punainen lanka ja rakentaa kokonaisuus, joka kertoo paitsi mitä olen tehnyt, myös miten ajattelen ja lähestyn ongelmia.",
  progress: {
    label: "Aikajana",
    title: "Projektin *kulku*",
    steps: [
      {
        title: "Lähtötilanne",
        text: "Portfolio esitteli projektejani ja teknistä osaamistani, mutta ei vielä kertonut selkeästi, millainen olen tekijänä tai mikä yhdistää tekemisiäni.",
      },
      {
        title: "Oman suunnan etsiminen",
        text: "Pysähdyin tarkastelemaan projektejani ja niiden kautta syntynyttä osaamistani. Huomasin, että yksittäisiä teknologioita yhdistävä tekijä oli kykyni hahmottaa kokonaisuuksia, tunnistaa ongelmia ja viedä ideoita käytäntöön.",
      },
      {
        title: "Sisällöllinen uudistaminen",
        text: "Etsin tavan kertoa ammatillisesta taustastani, kiinnostuksenkohteistani ja työskentelytavastani niin, että kokonaisuus tuntuu aidosti omalta. Halusin tuoda esiin myös aiemman työkokemukseni merkityksen.",
      },
      {
        title: "Visuaalinen uudistaminen",
        text: "Halusin sivustolle persoonallisemman ja elävämmän ilmeen. Uudistin rakenteen ja visuaalisen toteutuksen React-pohjaiseksi kokonaisuudeksi.",
      },
      {
        title: "Projektien avaaminen",
        text: "Rakensin projekteille omat sivunsa. Halusin näyttää valmiiden lopputulosten lisäksi niiden taustalla olevat ideat, valinnat, ongelmat ja oppimiskokemukset.",
      },
      {
        title: "Iterointi",
        text: "Kehitin kokonaisuutta vaiheittain. Arvioin sisältöä, käytettävyyttä, teknistä toteutusta ja visuaalista ilmettä erikseen ja uudelleen yhdessä.",
      },
    ],
  },
  ownWork: {
    label: "Oma osuus",
    title: "Mitä tein *itse*",
    items: [
      {
        title: "Kokonaisuuden hahmottaminen",
        text: "Tarkastelin projektejani ja kokemustani kokonaisuutena. Etsin niiden välisiä yhteyksiä ja tunnistin, millainen tapa ajatella ja työskennellä niitä yhdistää.",
      },
      {
        title: "Oman äänen löytäminen",
        text: "Työstin tekstejä useaan kertaan. Halusin kertoa alanvaihdostani ja osaamisestani rehellisesti ja tuoda esiin persoonallisuuteni sekä sen, mikä minua motivoi.",
      },
      {
        title: "Suunnittelu ja toteutus",
        text: "Tein päätökset sivuston rakenteesta, sisällöstä ja visuaalisesta suunnasta. Hyödynsin Lovablea ja Claude Codea toteutuksen apuna ja valitsin tekniset ratkaisut projektin tarpeiden mukaan.",
      },
      {
        title: "Kriittinen arviointi",
        text: "En tyytynyt ensimmäiseen versioon. Tarkastelin sivustoa eri näkökulmista, tunnistin puutteita ja kehitin kokonaisuutta, kunnes se vastasi paremmin tavoitettani.",
      },
    ],
  },
  statsLabel: "Luvut",
  stats: [
    { value: "6", label: "vaihetta" },
    { value: "5", label: "projektisivua" },
    { value: "React", label: "teknologiana" },
    { value: "1", label: "selkeä viesti" },
  ],
  reflection: {
    title: "Enemmän kuin verkkosivun uudistus",
    paragraphs: [
      "Tämä projekti opetti minulle, että hyvä lopputulos alkaa oikeiden kysymysten esittämisestä. Ensin pitää ymmärtää, mitä halutaan viestiä ja kenelle. Vasta sen jälkeen kannattaa päättää, miten se toteutetaan.",
      "Opin myös, kuinka tärkeää on tarkastella omaa työtä kriittisesti, kokeilla vaihtoehtoja ja uskaltaa muuttaa suuntaa, kun kokonaisuus ei vielä tunnu oikealta.",
    ],
  },
} as const;

// Project detail page: /wowsiivous
export const wowSiivous = {
  meta: {
    title: "WOW! Siivous — Maarit Hurskainen",
    description:
      "Verkkosivut joensuulaiselle siivousyritykselle — nimi, brändi ja sivusto alusta loppuun.",
  },
  back: "← Takaisin",
  hero: {
    label: "Projekti",
    title: "WOW! Siivous",
    subtitle:
      "Verkkosivut joensuulaiselle siivousyritykselle — nimi, brändi ja sivusto alusta loppuun.",
    site: { label: "Avaa sivusto", href: "https://wowsiivous.fi" },
    techLabel: "Teknologiat",
    tech: ["HTML", "CSS", "GitHub Pages", "Web3Forms", "Google Search Console"],
  },
  intro:
    "Keksin yritykselle nimen, suunnittelin logon ja brändivärit ja tein verkkosivut joensuulaiselle siivousyrittäjälle. Jatkokehityksessä lisäsin yhteydenottolomakkeen, kolme palvelusivua ja avasin sivuston hakukonenäkyvyyden Google Search Consolessa.",
  progress: {
    label: "Aikajana",
    title: "Projektin *kulku*",
    steps: [
      {
        title: "Ennen tätä projektia",
        text: "Keksin yritykselle nimen WOW! Siivous, suunnittelin logon ja brändivärit ja tein ensimmäisen version verkkosivuista. Sivusto julkaistiin GitHubissa.",
      },
      {
        title: "Lähtötilanne ja priorisointi",
        text: "Kävin sivun läpi ja ryhmittelin kehityskohteet: luottamus, varauspolku, hakukonenäkyvyys, käytettävyys.",
      },
      {
        title: "Lomake ja tietoturva",
        text: "Rakensin yhteydenottolomakkeen Web3Forms-palvelun varaan. Ratkaisu toimii ilman omaa palvelinta ja sisältää roskapostisuojan.",
      },
      {
        title: "Hakukonenäkyvyys",
        text: "Sivua ei ollut indeksoitu. Vahvistin sivuston omistajuuden Google Search Consolessa ja lähetin indeksointipyynnön.",
      },
      {
        title: "Myyvempi etusivu",
        text: "Kirjoitin uuden hero-tekstin, lisäsin toimintakehotteen jokaisen osion perään ja rakensin UKK-osion.",
      },
      {
        title: "Kolme palvelusivua",
        text: "Rakensin erilliset sivut kotisiivoukselle, yrityssiivoukselle ja ikkunanpesulle. Jokainen tukee paikallista hakukonenäkyvyyttä.",
      },
    ],
  },
  ownWork: {
    label: "Oma osuus",
    title: "Mitä tein *itse*",
    items: [
      {
        title: "Brändi",
        text: "Keksin yrityksen nimen, suunnittelin logon ja valitsin brändivärit. Tein koko visuaalisen ilmeen ennen kuin ensimmäinen rivi koodia oli kirjoitettu.",
      },
      {
        title: "Rajaukset ja päätökset",
        text: "Päätin, että lomake tehdään tietoturvallisesti ulkoisen palvelun kautta ja sivusto pysyy GitHubissa. Korjasin myös palvelualueen sanamuodon, hinnoittelun ja muut sisältövirheet.",
      },
      {
        title: "Hakukonenäkyvyys",
        text: "Vein vahvistustiedoston GitHubiin ja vahvistin sivuston omistajuuden Google Search Consolessa itse.",
      },
      {
        title: "Asiakasyhteistyö",
        text: "Toin ulkopuolista palautetta etusivusta ja ohjasin kehitystä asiakkaan tarpeiden mukaan. Sisältöluonnokset tarkistetaan asiakkaan kanssa ennen julkaisua.",
      },
    ],
  },
  statsLabel: "Luvut",
  stats: [
    { value: "1", label: "brändi alusta asti" },
    { value: "3", label: "uutta palvelusivua" },
    { value: "1", label: "lomake ilman palvelinta" },
    { value: "0", label: "aiempaa indeksointia → Google Search Console" },
  ],
} as const;

// Project detail page: /ai-agentti (no public demo, so no external links)
export const aiAgentti = {
  meta: {
    title: "AI-asiakaspalveluagentti — Maarit Hurskainen",
    description:
      "RAG-pohjainen demo: agentti, joka vastaa kysymyksiin yrityksen omasta dokumentaatiosta.",
  },
  back: "← Takaisin",
  hero: {
    label: "Projekti",
    // Soft hyphens (\u00AD) let the long word break on narrow screens instead of overflowing.
    title: "AI-asiakas\u00ADpalvelu\u00ADagentti",
    subtitle:
      "RAG-pohjainen demo: agentti, joka vastaa kysymyksiin yrityksen omasta dokumentaatiosta.",
    techLabel: "Teknologiat",
    tech: ["Python", "FastAPI", "LangChain", "ChromaDB", "OpenAI"],
  },
  intro:
    "Rakensin AI-asiakaspalveluagentin demoversion itsenäisesti. Yrityksellä ei ollut aiempaa ratkaisua — tutkin vaihtoehdot, tein päätökset ja ratkaisin ongelmat itse.",
  work: {
    label: "Työvaiheet",
    title: "Mitä *tein*",
    steps: [
      {
        title: "Arkkitehtuuri",
        text: "Rakensin embedding- ja hakuratkaisun alusta. Dokumenttien indeksointiprosessi Chroma-vektoritietokantaan.",
      },
      {
        title: "API-rajapinnat",
        text: "Kehitin FastAPI-rajapinnat keskustelua ja tiedonhaun testaamista varten.",
      },
      {
        title: "Ongelmanratkaisu",
        text: "NumPy-yhteensopivuus, LangChain-pakettien muuttuneet importit, API-avainten lataaminen, promptien syötteet ja dokumenttien kielimetatiedot vaativat selvittämistä ja testaamista.",
      },
      {
        title: "Testaus",
        text: "Vastasin koodin suorittamisesta, ratkaisujen arvioinnista ja testauksesta läpi projektin.",
      },
    ],
  },
  ownWork: {
    label: "Oma osuus",
    title: "Mitä tein *itse*",
    items: [
      {
        title: "Arkkitehtuurisuunnittelu",
        text: "Vastasin tavoitteiden määrittelystä ja ratkaisujen arvioinnista. Päätin mitä rakennetaan ja miksi.",
      },
      {
        title: "Tekninen toteutus",
        text: "Työskentelin itsenäisesti ilman valmista tukiverkostoa. Käytin ChatGPT:tä teknisenä työparina — arkkitehtuurin suunnittelussa, virheiden analysoinnissa ja ratkaisujen puntaroinnissa.",
      },
      {
        title: "Testaus ja verifiointi",
        text: "Suoritin koodin ja testasin ratkaisut itse. Arvioin tulosten oikeellisuuden ennen hyväksyntää.",
      },
      {
        title: "Ongelmanratkaisu",
        text: "Jokainen ongelma tuli eteen ensimmäistä kertaa — ja jokainen ratkaistiin. Riippuvuudet, muuttuneet importit, metatiedot. Itsenäinen ongelmanratkaisu oli projektin tärkein taito.",
      },
    ],
  },
  statsLabel: "Luvut",
  stats: [
    { value: "1", label: "RAG-demo rakennettu alusta" },
    { value: "3", label: "keskeistä teknologiaa (LangChain, Chroma, FastAPI)" },
    { value: "∞", label: "yhteensopivuusongelmaa ratkottu" },
  ],
} as const;

// Personal story page: /minusta (the professional introduction stays on the home page)
export const minusta = {
  meta: {
    title: "Minusta — Maarit Hurskainen",
    description: "Uteliaisuus vei lopulta koodin äärelle.",
  },
  back: "← Takaisin",
  label: "Minusta",
  title: "Uteliaisuus vei lopulta *koodin äärelle*",
  intro: {
    lead: "Olen luova ongelmanratkaisija, jota kiinnostavat teknologia, tekoäly ja liiketoiminnan kehittäminen. Haluan ymmärtää, miten asiat toimivat ja miten niistä voisi tehdä parempia. Minua innostaa mahdollisuus rakentaa teknologian avulla ratkaisuja, joista on oikeasti hyötyä ihmisille ja liiketoiminnalle.",
    paragraphs: [
      "Nuorena en vielä tiennyt, mihin suuntaan haluaisin kulkea, mutta uteliaisuus ja halu oppia uutta ovat kulkeneet mukanani aina.",
      "Ensimmäiset työelämäkokemukseni sain jo 14-vuotiaana Kustannusosakeyhtiö Otavan ostoreskontrassa. Autoin tositteiden arkistoinnissa ja siirtämisessä paperilta sähköiseen muotoon. En silloin arvannut, että löytäisin vuosia myöhemmin uudelleen teknologian pariin.",
    ],
  },
  path: {
    title: "Polku kohti *teknologiaa*",
    // highlight marks the turning point.
    steps: [
      {
        text: "Ennen teknologia-alaa ehdin kokeilla monenlaisia töitä ja kouluttautua eri aloille. Lentoaseman siivoustehtävistä siirryin McDonald'siin, jossa etenin henkilökunnan kouluttajaksi. Kasvit ja kukat veivät minut puutarha-alan opintoihin, ja valmistumisen jälkeen vietin viisi vuotta kukkakaupassa vastaten itsenäisesti liikkeen päivittäisestä toiminnasta. Näissä tehtävissä korostuivat ihmisten kohtaaminen, luovuus ja vastuun kantaminen.",
        highlight: false,
      },
      {
        text: "Myöhemmin kouluttauduin merkonomiksi ja siirryin taloushallinnon ja hallinnon tehtäviin Aalto-yliopistoon ja Itä-Suomen yliopiston harjoittelukouluun. Niistä sain kokemusta järjestelmällisestä työskentelystä, tarkkuudesta ja erilaisten kokonaisuuksien hallinnasta.",
        highlight: false,
      },
      {
        text: "Seuraavaksi hyppäsin yrittäjäksi ja toimin valmentajana sekä tapahtumajärjestäjänä reilun viiden vuoden ajan. Kouluttauduin myös NLP-valmentajaksi (neurolingvistinen ohjelmointi), mikä syvensi ymmärrystäni ihmisten ajattelumalleista, vuorovaikutuksesta ja siitä, miten uusia toimintatapoja opitaan. Yrittäjyydessä pääsin yhdistämään luovuuden, ihmisten kanssa työskentelyn ja omien ideoiden viemisen käytäntöön.",
        highlight: false,
      },
      {
        text: "Kun yrittäjyys hiljeni korona-aikana, pysähdyin miettimään tulevaa suuntaa. Melkein vahingossa aloittamani Aalto-yliopiston sovelluskehityskurssi avasi uuden oven. Koodaamisessa kohtasivat luovuus, ongelmanratkaisu, jatkuva oppiminen ja mahdollisuus rakentaa ideoista jotain konkreettista. Jokin loksahti paikalleen. Ensimmäistä kertaa pitkään aikaan tuntui, etten etsi enää uutta suuntaa, vaan olin löytänyt omani.",
        highlight: true,
      },
      {
        text: "Hakeuduin Riverian *Minustako koodaaja?* -koulutukseen ja jatkoin sen jälkeen ICT-perustutkintoon. Innostus kasvoi tekemisen myötä. Tammikuussa 2027 jatkan opintojani OAMKin *AI liike-elämässä* -koulutusohjelmassa.",
        highlight: false,
      },
    ],
  },
  team: {
    title: "Mitä tuon *tiimiin*",
    intro:
      "Aiemmat työvaiheeni asiakaspalvelussa, hallinnossa ja yrittäjänä eivät ole irrallisia palasia, vaan ne määrittävät tapani tehdä kehitystyötä:",
    items: [
      {
        label: "Liiketoiminta- ja asiakasymmärrystä",
        text: "Hahmotan, miksi ja kenelle ratkaisua rakennetaan – en tee tekniikkaa vain tekniikan vuoksi.",
      },
      {
        label: "Oma-aloitteisuutta ja vastuunkantoa",
        text: "Yrittäjätaustan ansiosta tartun asioihin itsenäisesti, pidän langat käsissä ja vien tehtävät maaliin.",
      },
      {
        label: "Vuorovaikutusta ja ongelmanratkaisua",
        text: "Toimin sujuvasti sekä tiimin sisällä että asiakasrajapinnassa ja etsin rakentavia tapoja edetä myös uusissa tilanteissa.",
      },
    ],
    closing:
      "Nyt tiedän olevani oikealla alalla. En etsi enää uutta suuntaa, vaan haluan syventää osaamistani, kasvaa tiimin mukana ja nähdä, mihin kaikkeen tällä tiellä voin päästä.",
  },
  hobbies: {
    title: "Vähän muutakin *kuin koodia*",
    items: [
      {
        label: "Shakki",
        text: "Pelaan aktiivisesti Chess.comissa. Shakissa kiehtovat strateginen ajattelu, ennakointi ja muuttuvien tilanteiden ratkaiseminen.",
      },
      {
        label: "Akryylimaalaus",
        text: "Maalaan akryyliväreillä. Luovuus ja tekniikka kulkevat minulla rinnakkain niin maalatessa kuin koodatessa.",
      },
      {
        label: "Arki",
        text: "Perheeseeni kuuluvat puoliso, kaksi lasta ja belgianpaimenkoira. He pitävät sopivasti kiinni myös muussa elämässä.",
      },
    ],
  },
  paintings: [
    { src: "/norsu.jpg", alt: "Akryylivärimaalaus elefantista", width: 1400, height: 1050 },
    { src: "/meri.jpg", alt: "Akryylivärimaalaus meriaiheesta", width: 1200, height: 879 },
  ],
} as const;
