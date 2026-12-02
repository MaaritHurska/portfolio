export const jobTitles = [
  "IT-tuki",
  "Testiautomaatio",
  "Web-kehittäjä",
  "AI-työkalut",
  "Pelinkehittäjä",
] as const;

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
    skills: ["Valokuvaus", "Akvarellimaalaus", "Pelisuunnittelu", "Kuvitus", "Shakki"],
  },
] as const;

export const aiPoints = [
  {
    icon: "chat",
    title: "Kehotteet arjen työkaluna",
    text: "Käytän tekoälyä ideointiin, koodin selittämiseen ja tekstien hiomiseen — ja tarkistan aina lopputuloksen itse.",
  },
  {
    icon: "code",
    title: "Koodaus tekoälyn kanssa",
    text: "Rakennan ja testaan nopeammin tekoälyavustajien kanssa, mutta ymmärrän mitä koodi tekee.",
  },
  {
    icon: "bot",
    title: "Omat chatbotit",
    text: "Olen rakentanut chatbotin, joka vastaa kysymyksiin annetun aineiston pohjalta.",
  },
  {
    icon: "shield",
    title: "Vastuullinen käyttö",
    text: "Tietosuoja, lähteiden tarkistus ja ihmisen harkinta kulkevat aina mukana.",
  },
] as const;

export const timeline = [
  {
    period: "2026 –",
    title: "OAMK",
    subtitle: "Oulun ammattikorkeakoulu",
    text: "Jatkan opintoja tieto- ja viestintätekniikan parissa ja syvennän osaamistani ohjelmistokehityksessä.",
  },
  {
    period: "2024 – 2026",
    title: "Riveria ICT",
    subtitle: "Tieto- ja viestintätekniikan perustutkinto",
    text: "Ohjelmointia, testausta, IT-tukea ja verkkoja — sekä paljon omia projekteja oppituntien ulkopuolella.",
  },
  {
    period: "2025",
    title: "Työharjoittelu",
    subtitle: "IT-tuki ja testaus",
    text: "Käyttäjien auttamista, laitteiden asennusta ja testitapausten kirjoittamista oikeassa työympäristössä.",
  },
  {
    period: "Ennen 2024",
    title: "Aiempi työkokemus",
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
    href: null,
  },
] as const;

// LinkedIn and GitHub are placeholders until Maarit provides her real links.
export const contact = {
  email: "maarit.hurskainen@icloud.com",
  linkedin: "https://www.linkedin.com/",
  github: "https://github.com/",
} as const;
