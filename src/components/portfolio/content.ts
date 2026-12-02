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
    intro: "Tekoäly kiinnostaa minua, koska se voi muuttaa paitsi työn tekemistä myös sitä, mihin ihmiset pystyvät.",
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
    skills: ["Robot Framework", "Playwright", "Manuaalinen testaus", "Testitapaukset", "Bugiraportointi"],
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
  },
  {
    title: "Revansklubben",
    kind: "Flutter-sovellus · Firebase",
    text: "Mobiilisovellus tietovisaklubille. iOS, Android ja selain. Kutsukoodijärjestelmä, reaaliaikainen data, automaattisesti testatut tietoturvasäännöt. Viety App Store -reviewiin asti.",
    tags: ["Flutter", "Dart"],
    href: null,
  },
  {
    title: "Kindgarden World",
    kind: "Selainpeli · React · Vite",
    text: "Joulukalenteripeli, jossa jokainen luukku kasvattaa talvipuutarhaa hyvällä teolla. Kaksikielinen, selainpohjainen, ei palvelinriippuvuuksia.",
    tags: ["JavaScript", "Pelisuunnittelu", "Kuvitus"],
    href: "https://kindgardenworld.com",
  },
  {
    title: "AI-chatbot",
    kind: "Tekoälyprojekti · Python · OpenAI",
    text: "RAG-pohjainen botti, joka hakee vastauksia dokumenteista. Projekti opetti, miten aineiston rakenne vaikuttaa vastausten tarkkuuteen — ja miksi pelkkä API-kutsu ei riitä.",
    tags: ["Tekoäly", "Kehotteet"],
    href: null,
  },
  {
    title: "WOW! Siivous",
    kind: "Yrityksen verkkosivut",
    text: "Selkeät ja raikkaat verkkosivut siivousyritykselle — helppo löytää palvelut ja ottaa yhteyttä.",
    tags: ["Web-suunnittelu", "HTML & CSS"],
    href: "https://wowsiivous.fi",
  },
] as const;

export const contact = {
  email: "maarit.hurskainen@icloud.com",
  linkedin: "https://www.linkedin.com/in/maarit-hurskainen-8a227b335/",
  github: "https://github.com/MaaritHurska/maarithurska.github.io",
} as const;
