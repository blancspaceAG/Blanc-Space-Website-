// =============================================================
//  CONTENU DU SITE D'ANNA. Tout le texte se modifie ici.
//  Sources : clippings.me/anna_blanc, blancspace.blog, YouTube.
//  "À COMPLÉTER" = information encore à demander à Anna.
// =============================================================

export const site = {
  name: "Anna Blanc",
  role: "Multimedia journalist and documentary maker",
  intro:
    "I’m a multimedia journalist. I make short documentaries and dig into data, mostly about social and ecological questions.",
  email: "", // À COMPLÉTER : le bouton e-mail apparaît dès que c'est rempli
  cv: "", // À COMPLÉTER : ex. "anna-blanc-cv.pdf" déposé dans public/
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/anna-blanc-b782b820b/" },
    { label: "Instagram", href: "https://www.instagram.com/a.g.mp4/" },
    { label: "YouTube", href: "https://www.youtube.com/@blancspace_ag" },
    { label: "Blog", href: "https://blancspace.blog/" },
  ],
};

export const nav = [
  { label: "Films", href: "/films/" },
  { label: "Writing", href: "/writing/" },
  { label: "About", href: "/about/" },
];

export interface Film {
  slug: string;
  title: string;
  youtube: string;
  date: string;
  color: "yellow" | "lime" | "blue";
  line: string;
  text: string[];
}

export const films: Film[] = [
  {
    slug: "street-values",
    title: "Street Values", // À CONFIRMER : "Street Value" sur YouTube
    youtube: "wmxXNSWp9G8",
    date: "May 2026",
    color: "yellow",
    line: "Can an empty room become a home using only discarded furniture?",
    text: [
      "In one of the world’s most expensive cities, thousands of dollars’ worth of furniture is left on the street every week.",
      "This short documentary follows one simple experiment: furnishing an empty room with nothing but what other people threw away. Along the way, it meets the people and organisations who turn “one man’s trash” into opportunity and income.",
    ],
  },
  {
    slug: "no-waste-on-the-moon",
    title: "No Waste on the Moon",
    youtube: "mXz97wykoWE",
    date: "March 2026",
    color: "lime",
    line: "Prof. Shon’s research hub turns urine into fertiliser.",
    text: [
      "An interview documentary with Prof. Shon, Director of the ARC Research Hub for Nutrients in a Circular Economy (NiCE).",
      "The hub turns urine into valuable nutrients and fertiliser, with technology that is sustainable, more or less affordable, and future-proof. I learned a lot talking to him. Maybe you will too.",
    ],
  },
  {
    slug: "trauma-glow",
    title: "Trauma Glow is a band from Vienna",
    youtube: "Vg5aEPkVAc0",
    date: "February 2026",
    color: "blue",
    line: "The hard work behind the scenes of a concert.",
    text: [
      "An observational short documentary about the band Trauma Glow.",
      "From Aarhus to Vienna, my team and I connected with the band to pay tribute to the passionate, dedicated work behind a concert, with a little insight into today’s band culture.",
    ],
  },
];

export const investigation = {
  title: "Who meets the Commission on data centres?",
  date: "December 2026",
  href: "https://blancspace.blog/2026/12/21/104/",
  text: "The EU wants to triple its data centre capacity, and the rules are being written right now. I analysed 93 meeting entries between Commission officials and lobbyists since December 2024.",
  seats: 92, // sièges sur 100 occupés par des intérêts commerciaux
  caption: "Commercial interests took 92 of every 100 seats at the table.",
};

export interface Article { title: string; date: string; href: string; lang?: string }

export const writing: { outlet: string; note: string; items: Article[] }[] = [
  {
    outlet: "HealthNews",
    note: "Health and medicine reporting, in German",
    items: [
      { title: "Ingwer: Immunbooster oder kommerzielle Werbelüge?", date: "January 2023", lang: "de", href: "https://healthnewsnet.de/news-2/ingwer-immunbooster-oder-kommerzielle-werbeluege-30760/" },
      { title: "Medizin der Zukunft: KI soll Entwicklung von Medikamenten beschleunigen", date: "January 2023", lang: "de", href: "https://healthnewsnet.de/news-2/medizin-der-zukunft-ki-soll-entwicklung-von-medikamenten-beschleunigen-30776/" },
      { title: "Cannabis als natürliches Schmerzmittel: Eine gute Idee?", date: "January 2023", lang: "de", href: "https://healthnewsnet.de/news-2/hanfprodukte-cannabis-als-medizin-bei-schmerzen-30712/" },
      { title: "TikTok-Trend: Lieferengpässe bei Diabetes-Medikament", date: "November 2022", lang: "de", href: "https://healthnewsnet.de/news-2/tiktok-trend-lieferengpaesse-bei-diabetiker-medikament-29645/" },
      // Coquille corrigée : le titre publié porte "Neurophrothese".
      { title: "Denken in Buchstaben: Eine Neuroprothese macht es möglich", date: "November 2022", lang: "de", href: "https://healthnewsnet.de/news-2/denken-in-buchstaben-eine-neurophrothese-macht-es-moeglich-29476/" },
    ],
  },
  {
    outlet: "Blanc-Space",
    note: "Personal essays on my blog",
    items: [
      { title: "What should I write when the friendship book asks: What makes you unique?", date: "March 2025", href: "https://blancspace.blog/2025/03/12/what-should-i-write-when-the-friendship-book-asks-what-makes-you-unique/" },
      { title: "The force of habit: The ultimate self-restriction challenge", date: "March 2025", href: "https://blancspace.blog/2025/03/12/the-force-of-habit/" },
      { title: "Being in Your 20s: A Sociological Perspective", date: "March 2025", href: "https://blancspace.blog/2025/03/12/being-in-your-20s/" },
    ],
  },
];

// Page About : un "friendship book" rempli, clin d'œil à son essai du blog.
// hide: true = réponse gardée ici mais pas affichée sur la page.
export const friendshipBook: { q: string; a: string; note?: string; hide?: boolean }[] = [
  { q: "My name is", a: "Anna Blanc" },
  { q: "When I grow up I want to be", a: "a director", note: "I found an old Word document in which I had carefully written down how to become one. I have been collecting ideas for the next short film ever since." },
  { q: "I have studied in", a: "Vienna, Aarhus, Sydney and Amsterdam", hide: true },
  { q: "I like to", a: "find creative, collaborative answers to complex problems", hide: true },
  { q: "What makes me unique", a: "my smile", note: "My standard answer when I was eight. It had to fit neatly on the line." },
];

// À COMPLÉTER avec le CV : dates, autres postes, langues, prix, compétences.
export const education = [
  { title: "Erasmus Mundus Master’s in Journalism, Media and Globalization", place: "Aarhus, Sydney, Amsterdam", note: "Now in the second year, specialising in Politics and Communication." },
  { title: "Bachelor’s in Publicity and Communication Studies", place: "University of Vienna", note: "" },
  { title: "Bachelor’s in Theater, Movie and Media Studies", place: "University of Vienna", note: "" },
];
export const work = [
  { title: "SAP", place: "Vienna", note: "Part of the Austrian team, where I manage the Managing Director’s LinkedIn account." },
];
