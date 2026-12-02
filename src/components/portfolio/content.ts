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
  heading: "Luova ihminen,\njoka sattuu\n*koodaamaan*",
  paragraphs: [
    "Olen ICT-osaaja, jota kiinnostaa erityisesti yksi kysymys: miten tekoäly voi muuttaa tapaa, jolla organisaatiot toimivat — ei vain nopeuttaa vanhoja prosesseja, vaan tehdä asioita *uudella tavalla*. Jatkan opintoja OAMKissa AI liike-elämässä -opinnoilla tammikuusta alkaen.",
    "Olen rakentanut Flutter-sovelluksen tuotantoon asti, opiskellut RAG-hakua ja OpenAI API:a käytännössä ja tehnyt automaatiotestausta oikeassa kehitystiimissä. Pidän siitä, että *ymmärrän* mitä teen — en vain käytä työkaluja.",
    "Koodin ulkopuolella valokuvaan, maalaan akvarelleilla ja pelaan shakkia.",
  ],
  english:
    "I'm a Finnish ICT graduate focused on AI automation and mobile development. I build things that work in production, not just in demos.",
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
    intro: "Käytän tekoälyä käytännön työssä. Tässä mitä se tarkoittaa minulle.",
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
    text: "Haen töitä AI-automaation, mobiilikehityksen tai testauksen parista — Joensuusta tai etänä.",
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
    skills: ["Windows", "Microsoft 365", "Verkot", "Laiteasennukset", "Käyttäjätuki"],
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
    text: "Harjoittelussa rakensin RAG-pohjaisen botin OpenAI API:lla. Opin, miten aineiston rakenne vaikuttaa vastausten tarkkuuteen.",
  },
  {
    title: "Vastuullinen käyttö",
    text: "Tietosuoja, lähteiden tarkistus ja ihmisen harkinta kulkevat aina mukana.",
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
    text: "Ohjelmointia, testausta ja IT-tukea — sekä yli 1 000 tuntia harjoittelua oikeassa kehitystiimissä.",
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
    text: "Yli 10 vuotta asiakaspalvelussa. Jäi käteen: ongelmanratkaisu, selkeä viestintä, rauhallisuus paineen alla.",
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
