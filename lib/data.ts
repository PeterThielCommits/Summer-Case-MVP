// Demo data: every nominee, project and number here is synthetic.
export type Category = "Climate" | "Fintech" | "Health" | "AI & Data" | "Consumer" | "Deep Tech";

export type Nominee = {
  id: string;
  name: string;
  role: string;
  company: string;
  tagline: string;
  description: string;
  category: Category;
  city: string;
  founded: number;
  stage: string;
  votes: number; // votes at page load
  pace: number; // modeled votes per hour until close, drives the projection
  heat: number; // relative odds of winning a simulated live vote
  photo: string;
};

export const CATEGORIES: Category[] = ["Climate", "Fintech", "Health", "AI & Data", "Consumer", "Deep Tech"];

// Voting closes 30 Dec 2026, 19:00 UTC.
export const CLOSES_AT = Date.UTC(2026, 11, 30, 19, 0, 0);

const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=640&h=800&q=70&crop=faces`;

export const NOMINEES: Nominee[] = [
  {
    id: "amara-okafor", name: "Amara Okafor", role: "Co-founder & CEO", company: "Tidewell",
    tagline: "Grid-scale storage in retired shipping containers",
    description: "Tidewell turns decommissioned containers into modular battery rooms that plug into rural mini-grids. Forty-one sites across West Africa keep clinics and cold chains running through outages.",
    category: "Climate", city: "Lagos", founded: 2022, stage: "Series A",
    votes: 18432, pace: 212, heat: 1.35, photo: u("photo-1531123897727-8f129e1688ce"),
  },
  {
    id: "lukas-brenner", name: "Lukas Brenner", role: "Founder", company: "Ledgerline",
    tagline: "Real-time bookkeeping for one-person companies",
    description: "Ledgerline reads bank feeds and receipts as they arrive and keeps a solo founder's books closed every single day, so tax season becomes an export instead of a month.",
    category: "Fintech", city: "Vienna", founded: 2021, stage: "Seed",
    votes: 16120, pace: 168, heat: 1.0, photo: u("photo-1500648767791-00dcc994a43e"),
  },
  {
    id: "priya-raman", name: "Priya Raman", role: "Co-founder & CTO", company: "Saline",
    tagline: "Hospital-at-home monitoring without the wires",
    description: "Saline's adhesive patch streams vitals from patients recovering at home to the ward that discharged them, catching deterioration hours earlier than scheduled check-ins.",
    category: "Health", city: "Bengaluru", founded: 2020, stage: "Series B",
    votes: 17288, pace: 230, heat: 1.4, photo: u("photo-1573496359142-b8d87734a5a2"),
  },
  {
    id: "mateo-alvarez", name: "Mateo Álvarez", role: "Founder & CEO", company: "Cosecha",
    tagline: "Crop forecasts small farms can actually afford",
    description: "Cosecha combines satellite passes with SMS check-ins from growers to predict yield and the best week to sell, for less than the price of a bag of fertiliser a season.",
    category: "AI & Data", city: "Bogotá", founded: 2022, stage: "Seed",
    votes: 12904, pace: 140, heat: 0.95, photo: u("photo-1506794778202-cad84cf45f1d"),
  },
  {
    id: "hana-sato", name: "Hana Sato", role: "Co-founder", company: "Mottainai",
    tagline: "A resale button for every product page",
    description: "Mottainai lets brands buy back what they sold and list it again, refurbished, beside the new item. Returns become inventory instead of landfill.",
    category: "Consumer", city: "Osaka", founded: 2023, stage: "Pre-seed",
    votes: 9876, pace: 120, heat: 0.9, photo: u("photo-1544005313-94ddf0286df2"),
  },
  {
    id: "david-mensah", name: "David Mensah", role: "Founder & CEO", company: "Kola Pay",
    tagline: "Cross-border payroll settled in minutes",
    description: "Kola Pay pays remote teams across 23 African markets in local currency the same day, with the compliance paperwork filed automatically in each country.",
    category: "Fintech", city: "Accra", founded: 2021, stage: "Series A",
    votes: 14560, pace: 175, heat: 1.1, photo: u("photo-1507003211169-0a1dd7228f2d"),
  },
  {
    id: "sofia-lindqvist", name: "Sofia Lindqvist", role: "Co-founder & CEO", company: "Fjordlab",
    tagline: "Kelp-based packaging that composts in six weeks",
    description: "Fjordlab farms kelp off the Norwegian coast and presses it into rigid food trays. Grocery chains in four countries have replaced plastic punnets with them.",
    category: "Climate", city: "Bergen", founded: 2020, stage: "Series A",
    votes: 11230, pace: 110, heat: 0.8, photo: u("photo-1438761681033-6461ffad8d80"),
  },
  {
    id: "omar-haddad", name: "Omar Haddad", role: "Founder", company: "Quanta Forge",
    tagline: "Room-temperature photonic chips for edge AI",
    description: "Quanta Forge builds photonic inference chips that run vision models at a fraction of the power of a GPU, aimed at drones, cameras and factory lines.",
    category: "Deep Tech", city: "Amman", founded: 2019, stage: "Series B",
    votes: 13410, pace: 150, heat: 1.0, photo: u("photo-1472099645785-5658abf4ff4e"),
  },
  {
    id: "chloe-martin", name: "Chloé Martin", role: "Co-founder & CEO", company: "Lumen Rx",
    tagline: "Medication schedules that adapt to real life",
    description: "Lumen Rx rebuilds a patient's dose plan around their actual day, sleep and meals, and tells the pharmacist when adherence starts to slip.",
    category: "Health", city: "Lyon", founded: 2022, stage: "Seed",
    votes: 10388, pace: 132, heat: 0.95, photo: u("photo-1580489944761-15a19d654956"),
  },
  {
    id: "jin-park", name: "Jin Park", role: "Founder & CEO", company: "Groundtruth",
    tagline: "Labelled data audits for AI teams",
    description: "Groundtruth samples a model's training data, checks it against expert reviewers and returns a signed report of what is mislabelled, duplicated or missing.",
    category: "AI & Data", city: "Seoul", founded: 2023, stage: "Seed",
    votes: 15302, pace: 205, heat: 1.25, photo: u("photo-1519085360753-af0119f7cbe7"),
  },
  {
    id: "zainab-yusuf", name: "Zainab Yusuf", role: "Co-founder", company: "Stitchwise",
    tagline: "On-demand garment factories for indie brands",
    description: "Stitchwise pools idle capacity across 60 small workshops so an independent label can produce a run of fifty pieces at the unit price of five thousand.",
    category: "Consumer", city: "Istanbul", founded: 2021, stage: "Series A",
    votes: 8740, pace: 96, heat: 0.75, photo: u("photo-1534528741775-53994a69daeb"),
  },
  {
    id: "elias-novak", name: "Elias Novak", role: "Founder & CTO", company: "Hollow Earth",
    tagline: "Geothermal drilling that reuses oil-well rigs",
    description: "Hollow Earth retrofits idle oil and gas rigs to drill closed-loop geothermal wells, giving crews and equipment a second life in clean heat.",
    category: "Deep Tech", city: "Prague", founded: 2020, stage: "Series A",
    votes: 12077, pace: 126, heat: 0.85, photo: u("photo-1539571696357-5a69c17a67c6"),
  },
];

// Cities the simulated live feed attributes incoming votes to.
export const FEED_CITIES = ["Lisbon", "Nairobi", "Berlin", "São Paulo", "Toronto", "Singapore", "Warsaw", "Dubai", "Melbourne", "Austin", "Tbilisi", "Mexico City", "Almaty", "Cape Town", "Helsinki", "Manila"];
