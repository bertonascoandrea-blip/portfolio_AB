export const hero = {
  name: "Andrea Bertonasco",
  title: "Junior Digital Marketing — Performance Marketing & Data Analysis",
  bio: "Marketer con background nella vendita tecnica, dove ho imparato a leggere le persone prima ancora dei numeri. Il mio approccio unisce la comprensione del marketing alla concretezza dell'esperienza sales, con un focus su processi, AI e automazione.",
  ctaPrimary: { label: "Scopri i progetti", href: "#progetti-marketing" },
  ctaSecondary: { label: "Scarica il CV", href: "/AndreaBertonasco_CV.pdf" },
};

export type ProjectTag = string;

export interface Project {
  brand: string;
  title: string;
  type: string;
  description: string;
  tags: ProjectTag[];
  stack?: string[];
}

export const projectsMarketingNote =
  "Project work realizzati durante il Master in Digital Marketing & AI presso Talent Garden, su brief di aziende reali.";

export const projectsMarketing: Project[] = [
  {
    brand: "Leroy Merlin",
    title: "Simulazione strategica di campagna organica",
    type: "Customer Journey & Content Strategy",
    description:
      "Customer journey su 3 SKU estivi (barbecue, piscina, set giardino), bacino stimato 8.4M utenti. Benchmark KPI reali, scenario PRIMA/DOPO con proiezioni di crescita, approccio multichannel.",
    tags: [
      "Customer Journey Mapping",
      "KPI Benchmarking",
      "Content Strategy",
      "Data Analysis",
    ],
  },
  {
    brand: "Oway",
    title: "Campagna di lead generation full-funnel",
    type: "Lead Generation & Funnel Design",
    description:
      "Strategia per brand haircare B2B2C rivolta a saloni. Evento \"Oway Prima Vera\", landing page, email nurturing sequence, social strategy. Progetto in team con presentazione a stakeholder.",
    tags: [
      "Lead Generation",
      "Funnel Design",
      "Email Marketing",
      "Event Marketing",
      "Landing Page",
    ],
  },
  {
    brand: "Disneyland Paris",
    title: "Media plan performance multicanale",
    type: "Media Planning & Paid Advertising",
    description:
      "Piano media con budget €150K, 3 scenari AOV, landing page con tool \"Paris Magic Planner\", personas dettagliate. Canali: Google Ads, Meta Ads, TikTok Ads.",
    tags: [
      "Media Planning",
      "Budget Allocation",
      "Paid Advertising",
      "Audience Segmentation",
      "Landing Page Design",
    ],
  },
  {
    brand: "WeRoad",
    title: "Strategia digital marketing individuale",
    type: "Project Work Finale",
    description:
      "Progetto individuale di chiusura master. Strategia digital marketing potenziata dall'AI per WeRoad con integrazione di workflow n8n per automazione e data visualization.",
    tags: [
      "Marketing Strategy",
      "AI & Automation",
      "n8n",
      "Data Visualization",
      "CRM",
    ],
  },
];

export const projectsPersonalNote =
  "Costruiti autonomamente, fuori dall'ambito accademico.";

export const projectsPersonal: Project[] = [
  {
    brand: "Tournament Manager",
    title: "Web app mobile-first",
    type: "Full-Stack Development",
    description:
      "App per gestione in tempo reale di tornei amatoriali di calcio a 5. Gestione roster, match management live (gol, assist, ammonizioni, espulsioni, sostituzioni), classifica automatica con criteri configurabili, fase a eliminazione diretta, multi-utente.",
    stack: ["Next.js 14", "Supabase", "Tailwind CSS", "Vercel"],
    tags: ["Full-Stack Development", "Real-Time Data", "UX Design", "Product Thinking"],
  },
  {
    brand: "Marketer Match",
    title: "Web app full-stack",
    type: "Talent Garden Master Project",
    description:
      "App sviluppata per il master Talent Garden. Quiz attitudinale che mappa studenti a archetipi di marketer e genera team bilanciati. Dashboard admin per gestione risultati.",
    stack: ["Vercel", "Supabase", "PostgreSQL"],
    tags: ["Full-Stack Development", "Database Design", "UX/UI", "Algorithm Design"],
  },
  {
    brand: "Home Server & AI Workflows",
    title: "Infrastruttura personale",
    type: "AI & Automation",
    description:
      "Mac Mini configurato come server AI locale. Modelli AI locali via Open Claw, workflow quotidiani automatizzati con n8n + Claude API (morning briefing, news aggregation, task automation).",
    stack: ["n8n (self-hosted)", "Claude API", "macOS Server"],
    tags: ["AI & Automation", "Workflow Design", "API Integration", "Self-Hosting"],
  },
  {
    brand: "Strava Performance Tracker",
    title: "Dashboard dati personali",
    type: "Personal Analytics",
    description:
      "Sistema di monitoraggio allenamenti running collegato a Strava e Garmin. Tracking dati biometrici: frequenza cardiaca, VO2max, recovery, progressione intervalli.",
    stack: ["Strava API", "Garmin API"],
    tags: ["API Integration", "Data Visualization", "Personal Analytics"],
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "Tecnico Commerciale",
    company: "Pressoil Srl",
    period: "settembre 2023 – febbraio 2026",
    bullets: [
      "Gestione autonoma del ciclo di vendita 360°: acquisizione clienti B2B, negoziazione, offerte e post-vendita",
      "Implementazione CRM aziendale per tracking lead e ottimizzazione dei processi commerciali",
      "Organizzazione end-to-end delle fiere di settore: selezione eventi, allestimento e rappresentanza aziendale",
      "Gestione social media aziendale e supporto alle attività di marketing e brand positioning",
    ],
  },
];

export interface EducationItem {
  school: string;
  title: string;
  period: string;
  detail?: string;
  bullets?: string[];
}

export const education: EducationItem[] = [
  {
    school: "Talent Garden Milano",
    title: "Master in Digital Marketing & AI",
    period: "feb 2026 – lug 2026",
    bullets: [
      "Performance marketing, SEO/SEA, paid media, budget allocation",
      "Dashboard, reportistica, analisi dati per campagne digitali",
      "CRM Automation, funnel di acquisizione, tool AI applicati al marketing",
      "Project work su brief reali: Disneyland Paris, Leroy Merlin, Oway, WeRoad",
    ],
  },
  {
    school: "ITS Piemonte",
    title: "Tecnico Superiore, Marketing e Internazionalizzazione",
    period: "2022 – 2024",
    detail: "voto: 92/100",
    bullets: [
      "Marketing internazionale, pianificazione vendite, gestione relazioni clienti",
      "Negoziazione B2B, gestione portafoglio clienti, ottimizzazione processi vendita",
      "CRM, lead generation, gestione profitti e perdite",
    ],
  },
  {
    school: 'IIS "Curie-Vittorini"',
    title: "Liceo Scientifico, opzione Scienze Applicate",
    period: "2016 – 2022",
  },
];

export interface SkillGroup {
  label: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  { label: "Advertising", items: ["Google Ads", "Meta Ads", "TikTok Ads"] },
  { label: "Analytics & Reporting", items: ["Google Analytics", "Looker Studio"] },
  { label: "AI & Automazione", items: ["Claude AI (Anthropic)", "n8n"] },
  { label: "CRM & Sales", items: ["HubSpot"] },
  { label: "Design & Content", items: ["Figma"] },
  { label: "Development", items: ["Next.js", "Supabase", "Tailwind CSS", "Vercel", "GitHub"] },
  { label: "Produttività", items: ["Microsoft Office Suite", "Google Workspace"] },
];

export const softSkills: string[] = [
  "Problem solving orientato ai dati",
  "Autonomia operativa",
  "Apprendimento rapido",
  "Lavoro in team",
];

export interface Passion {
  emoji: string;
  title: string;
  description: string;
}

export const passions: Passion[] = [
  {
    emoji: "🏎️",
    title: "Motori",
    description: "Appassionato di automotive.",
  },
  {
    emoji: "🤖",
    title: "AI Applicata",
    description:
      "Server locale, automazioni quotidiane, sperimentazione continua con tool AI.",
  },
  {
    emoji: "🏃",
    title: "Running",
    description: "Runner data-driven, monitoro ogni sessione con Garmin e Strava.",
  },
];

export const contact = {
  email: "bertonascoandrea@gmail.com",
  linkedin: {
    label: "Bertonasco Andrea",
    href: "https://www.linkedin.com/in/bertonasco-andrea",
  },
  city: "Torino",
  cvHref: "/AndreaBertonasco_CV.pdf",
  cvLabel: "Scarica il mio CV",
  openTo:
    "Aperto a opportunità in digital marketing, performance marketing e ruoli che combinino dati, strategia e creatività.",
  privacy:
    "Autorizzo il trattamento dei miei dati personali ai sensi del D. Lgs. 196/2003, del D.Lgs 101/2018 e del GDPR (Regolamento UE 2016/679).",
};

export const navLinks = [
  { label: "Progetti", href: "#progetti-marketing" },
  { label: "Progetti personali", href: "#progetti-personali" },
  { label: "Esperienza", href: "#esperienza" },
  { label: "Formazione", href: "#formazione" },
  { label: "Competenze", href: "#competenze" },
  { label: "Contatti", href: "#contatti" },
];

/**
 * Numeri oggettivi derivati dai contenuti già presenti sopra, usati come
 * piccoli richiami visivi dentro Hero, Progetti Marketing, Competenze e
 * Formazione (nessuna sezione dedicata). Nessuna metrica o percentuale viene
 * inventata: i valori sono conteggi diretti degli array esistenti
 * (projectsMarketing, projectsPersonal, skillGroups) o cifre già citate nelle
 * descrizioni dei progetti / nelle date di experience ed education (durata
 * in mesi calcolata come differenza tra le date indicate).
 */
export interface AnalyticsStat {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
}

export const analyticsStats: AnalyticsStat[] = [
  {
    value: 8.4,
    decimals: 1,
    suffix: "M",
    label: "Bacino stimato utenti",
    detail: "Leroy Merlin — customer journey su 3 SKU estivi",
  },
  {
    value: 150,
    prefix: "€",
    suffix: "K",
    label: "Budget media plan",
    detail: "Disneyland Paris — Google Ads, Meta Ads, TikTok Ads",
  },
  {
    value: projectsMarketing.length + projectsPersonal.length,
    label: "Progetti realizzati",
    detail: `${projectsMarketing.length} marketing · ${projectsPersonal.length} personali`,
  },
  {
    value: 29,
    label: "Mesi di esperienza professionale",
    detail: "Pressoil Srl — settembre 2023 → febbraio 2026",
  },
];

export interface AnalyticsProjectSplit {
  label: string;
  count: number;
}

export const analyticsProjectSplit: AnalyticsProjectSplit[] = [
  { label: "Marketing", count: projectsMarketing.length },
  { label: "Personali", count: projectsPersonal.length },
];

export const analyticsSkillDistribution: AnalyticsProjectSplit[] = skillGroups.map((group) => ({
  label: group.label,
  count: group.items.length,
}));

export interface AnalyticsDuration {
  label: string;
  months: number;
  detail: string;
}

export const analyticsDurations: AnalyticsDuration[] = [
  { label: "Esperienza professionale", months: 29, detail: "set 2023 – feb 2026" },
  { label: "Master Talent Garden", months: 5, detail: "feb 2026 – lug 2026" },
];
