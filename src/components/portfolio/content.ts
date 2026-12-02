export const jobTitles = [
  "testiautomaatio",
  "web-kehitys",
  "AI-työkalut",
  "pelisuunnittelu",
] as const;

// Words wrapped in *asterisks* are rendered as italic serif emphasis.
export const hero = {
  label: "Hei, olen",
  firstName: "Maarit",
  lastName: "Hurskainen",
  tagline: "Koodaan, testaan ja rakennan — ja välillä teen *muutakin*.",
  primaryCta: "Katso projektit",
  secondaryCta: "Tutustu minuun",
} as const;

export const about = {
  label: "Minusta",
  heading: "Luova ihminen,\njoka sattuu\n*koodaamaan*",
  paragraphs: [
    "Olen vastavalmistunut ICT-alan osaaja Suomesta. Pidän siitä, kun asiat toimivat — ja siitä, kun saan selvittää, *miksi* ne eivät toimi. Teen IT-tukea, testiautomaatiota ja web-kehitystä, ja rakennan omia pelejä.",
    "Koodin ulkopuolella valokuvaan, maalaan akvarelleilla ja pelaan shakkia. Uskon, että sama *uteliaisuus* ja kärsivällisyys näkyy kaikessa mitä teen.",
  ],
  english:
    "In English: I'm a Finnish ICT graduate who codes, tests and builds — and paints, photographs and plays chess in between.",
  badge: "Valmistunut 2026",
  photoAlt: "Maarit Hurskainen",
} as const;

export const sectionCopy = {
  skills: {
    label: "Taidot",
    title: "Mitä *osaan*",
    intro: "Ei prosenttipalkkeja — vain asioita, joita oikeasti käytän.",
  },
  ai: {
    label: "Tekoälyosaaminen",
    title: "Tekoäly on työkalu — ei *taikatemppu*",
    intro: "Käytän tekoälyä käytännön työssä joka päivä. Tässä mitä se tarkoittaa minulle.",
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
    text: "Etsin töitä help deskin, testauksen tai web-kehityksen parista. Jos tiimissäsi on paikka *uteliaalle* tekijälle — tai haluat vain vaihtaa ajatuksia shakista ja akvarelleista — laita viestiä.",
    emailButton: "Sähköposti",
    location: "Joensuu",
    footer: "© 2026 Maarit Hurskainen · Tehty käsin, teen ja kärsivällisyyden voimalla",
  },
  nav: { cta: "Ota yhteyttä", menuLabel: "Päävalikko" },
} as const;

export const navLinks = [
  { href: "#minusta", label: "Minusta" },
  { href: "#taidot", label: "Taidot" },
  { href: "#polku", label: "Polku" },
  { href: "#projektit", label: "Projektit" },
] as const;

export const skillGroups = [
  {
    title: "Web-kehitys",
    tone: "peach",
    skills: ["HTML & CSS", "JavaScript", "TypeScript", "React", "Flutter", "Git"],
  },
  {
    title: "Testaus",
    tone: "sage",
    skills: ["Robot Framework", "Playwright", "Manuaalinen testaus", "Testitapaukset", "Bugiraportointi"],
  },
  {
    title: "IT-tuki",
    tone: "peach",
    skills: ["Windows", "Microsoft 365", "Verkot", "Laiteasennukset", "Käyttäjätuki"],
  },
  {
    title: "Luova puoli",
    tone: "sage",
    skills: ["Valokuvaus", "Akvarellimaalaus", "Pelisuunnittelu", "Shakki"],
  },
] as const;

export const aiPoints = [
  {
    title: "Kehotteet arjen työkaluna",
    text: "Käytän tekoälyä ideointiin, koodin selittämiseen ja tekstien hiomiseen — ja tarkistan aina lopputuloksen itse.",
  },
  {
    title: "Koodaus tekoälyn kanssa",
    text: "Rakennan ja testaan nopeammin tekoälyavustajien kanssa, mutta ymmärrän mitä koodi tekee.",
  },
  {
    title: "Omat chatbotit",
    text: "Olen rakentanut chatbotin, joka vastaa kysymyksiin annetun aineiston pohjalta.",
  },
  {
    title: "Vastuullinen käyttö",
    text: "Tietosuoja, lähteiden tarkistus ja ihmisen harkinta kulkevat aina mukana.",
  },
] as const;

export const timeline = [
  {
    period: "2026 –",
    title: "OAMK",
    kind: "education",
    subtitle: "Oulun ammattikorkeakoulu",
    text: "Jatkan opintoja tieto- ja viestintätekniikan parissa ja syvennän osaamistani ohjelmistokehityksessä.",
  },
  {
    period: "2024 – 2026",
    title: "Riveria ICT",
    kind: "education",
    subtitle: "Tieto- ja viestintätekniikan perustutkinto",
    text: "Ohjelmointia, testausta, IT-tukea ja verkkoja — sekä paljon omia projekteja oppituntien ulkopuolella.",
  },
  {
    period: "2025",
    title: "Työharjoittelu",
    kind: "work",
    subtitle: "IT-tuki ja testaus",
    text: "Käyttäjien auttamista, laitteiden asennusta ja testitapausten kirjoittamista oikeassa työympäristössä.",
  },
  {
    period: "Ennen 2024",
    title: "Aiempi työkokemus",
    kind: "work",
    subtitle: "Asiakaspalvelu",
    text: "Vuosien kokemus ihmisten kanssa työskentelystä: kuuntelemista, ongelmanratkaisua ja rauhallisuutta kiireessä.",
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
    kind: "Flutter-sovellus",
    text: "Mobiilisovellus, jossa pelikaverit pitävät kirjaa otteluista ja reilusta revanssista.",
    tags: ["Flutter", "Dart"],
    href: null,
  },
  {
    title: "Kindgarden World",
    kind: "Selainpeli",
    text: "Ystävällisyyden joulukalenteripeli: jokainen luukku kasvattaa puutarhaa pienellä hyvällä teolla.",
    tags: ["JavaScript", "Pelisuunnittelu", "Kuvitus"],
    href: "https://kindgardenworld.com",
  },
  {
    title: "AI-chatbot",
    kind: "Tekoälyprojekti",
    text: "Chatbot, joka vastaa kysymyksiin annetun aineiston perusteella selkeästi ja ystävällisesti.",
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
