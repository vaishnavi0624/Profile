/**
 * Every island on the chart. Edit this file to update the whole site —
 * the map, the tour, the index and the landing cards all read from here.
 *
 * `map.x / map.y` are CENTRE coordinates in the 2400×1500 chart world.
 * Links may be omitted (null) — CodeSync is "on request" for now; add its
 * GitHub/demo URLs here later and the card buttons appear automatically.
 */
export type IslandArt = 'codesync' | 'trendzzz' | 'parking' | 'hotel' | 'hashing' | 'home';

export interface Project {
  id: string;
  name: string;
  /** Short name drawn on the island's label pill. */
  mapLabel: string;
  /** Ming-style "a → b" transformation line. */
  motto: string;
  shortLine: string;
  description: string;
  highlights: string[];
  tech: string[];
  /** Headline number + where it comes from (small print), like the reference site. */
  stat: { value: string; label: string; source: string };
  links: { github?: string; demo?: string; demoLabel?: string };
  /** When true, show "code & demo on request" instead of external buttons. */
  onRequest?: boolean;
  coast: string;
  accent: string;
  art: IslandArt;
  map: { x: number; y: number; width: number; rotation: number };
}

export const WORLD = { width: 2400, height: 1500 } as const;

/** Order = sailing/tour order. The flagship goes first, home port last. */
export const projects: Project[] = [
  {
    id: 'codesync',
    name: 'CodeSync',
    mapLabel: 'CodeSync',
    motto: 'many cursors → one shared editor',
    shortLine: 'A collaborative web-based IDE where a whole team writes, runs and designs together.',
    description:
      'A realtime collaborative IDE built around CRDT-based simultaneous editing, so several developers can write the same file at once without conflicts. It pairs isolated, containerised code execution with role-based access, an intelligent whiteboard for system design, and one dashboard for tasks, notes, Git activity and the team.',
    highlights: [
      'CRDT-based simultaneous editing — conflict-free realtime collaboration',
      'Role-based access control (RBAC) for team spaces',
      'Containerised, isolated code execution',
      'Intelligent whiteboard for designing systems together',
      'Unified dashboard: tasks, notes, Git and team activity',
    ],
    tech: ['CRDT sync', 'RBAC', 'Containerised execution', 'Realtime whiteboard', 'Team dashboard'],
    stat: {
      value: '21st',
      label: 'Aavishkar Research Convention — finalist presenter',
      source: 'Résumé · December 2026',
    },
    links: {},
    onRequest: true,
    coast: 'Flagship Builds',
    accent: '#e0582b',
    art: 'codesync',
    map: { x: 1200, y: 620, width: 380, rotation: -2 },
  },
  {
    id: 'trendzzz',
    name: 'TrendzZz',
    mapLabel: 'TrendzZz',
    motto: 'static prices → prices that watch the market',
    shortLine: 'Dynamic pricing & competitor-intelligence for e-commerce sellers.',
    description:
      'TrendzZz (born in its repo as PriceEdge) is a dynamic-pricing platform for Shopify and WooCommerce sellers. It continuously monitors competitor movements, estimates empirical price elasticity, forecasts demand, and executes bounded, profit-maximising price updates behind fail-closed safety guardrails — with a plain-language explanation for every decision.',
    highlights: [
      'Econometric optimisation: bounded search maximising (price − COGS) × demand',
      'Explainable AI — why each price moved, in natural language',
      'Transparent 5-factor confidence score (0–100%)',
      'Fail-closed safety: margin floors, change bounds, stock-out surge rules',
      'Three modes: Manual, Approval and Automatic pricing',
      'Headless Playwright scraper tracking competitor prices & stock-outs',
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'Playwright', 'LightGBM', 'Next.js', 'TypeScript'],
    stat: {
      value: '3',
      label: 'pricing modes — Manual, Approval & Automatic',
      source: 'TrendzZz repository README',
    },
    links: { github: 'https://github.com/vaishnavi0624/TrendzZz' },
    coast: 'Flagship Builds',
    accent: '#0f766e',
    art: 'trendzzz',
    map: { x: 900, y: 320, width: 320, rotation: 2 },
  },
  {
    id: 'smart-parking',
    name: 'Smart Parking System',
    mapLabel: 'Smart Parking',
    motto: 'guesswork parking → a managed floorplan',
    shortLine: 'A Java system for keeping track of parking slots and vehicles.',
    description:
      'A Smart Parking Management System written in Java, organised as a classic Eclipse project under com.parking. It tackles the everyday chaos of a parking lot — which slots are free, which vehicles are inside, and how the floor is being used — in one place. (Copy lives here: edit this paragraph in src/data/projects.ts to describe the exact features.)',
    highlights: [
      'Java application structured under src/com/parking',
      'Tracks parking slots and vehicle movement through the lot',
      'Open project — forked once already on GitHub',
    ],
    tech: ['Java', 'Eclipse project', 'Console/GUI-ready structure'],
    stat: {
      value: 'Java',
      label: 'slot & vehicle management system',
      source: 'GitHub repository · vaishnavi0624/Smart-Parking-Management-System',
    },
    links: { github: 'https://github.com/vaishnavi0624/Smart-Parking-Management-System' },
    coast: 'Java Harbours',
    accent: '#2563eb',
    art: 'parking',
    map: { x: 1920, y: 340, width: 320, rotation: -2 },
  },
  {
    id: 'hotel-management',
    name: 'Hotel Management Project',
    mapLabel: 'Hotel Management',
    motto: 'paper registers → one booking ledger',
    shortLine: 'A layered Java + JDBC hotel system: rooms, customers, bookings, bills.',
    description:
      'A beginner-friendly Java JDBC project with a clean layered architecture: model classes (Room, Customer, Booking, Bill), DAO interfaces with JDBC implementations, a service layer for business logic, a DbConnection utility, and a console dashboard UI. Ships with its SQL schema to spin up the database in minutes.',
    highlights: [
      'Layered design: model · dao / dao.impl · service / service.impl · util · ui',
      'Four core models — Room, Customer, Booking and Bill',
      'SQL setup script (hotel_management_system.sql) included',
      'Maven project — run com.anudip.hotelmanagement.ui.HotelManagementDashboard',
    ],
    tech: ['Java', 'JDBC', 'Maven', 'SQL', 'Eclipse'],
    stat: {
      value: '4',
      label: 'core models — Room · Customer · Booking · Bill',
      source: 'Repository README',
    },
    links: { github: 'https://github.com/vaishnavi0624/Hotel-Management-Project' },
    coast: 'Java Harbours',
    accent: '#b45309',
    art: 'hotel',
    map: { x: 1930, y: 1020, width: 330, rotation: 2 },
  },
  {
    id: 'password-hashing',
    name: 'Password Protection using Hashing',
    mapLabel: 'Hashing Rock',
    motto: 'plain-text passwords → one-way hashes',
    shortLine: 'Stores a SHA-256 hash instead of the password — even a leaked database stays safe.',
    description:
      'A small web app that demonstrates modern credential protection. Instead of storing plain-text passwords, the system stores a 256-bit SHA-256 hash. At login the entered password is re-hashed and compared to the stored value — a one-way process, so passwords stay protected even if the database is compromised.',
    highlights: [
      'SHA-256 one-way hashing — no plain-text passwords stored',
      'Login re-hashes the attempt and compares hashes',
      'Safe even if the underlying user store leaks',
      'Runs as a small Flask web app — clone the repo and try the hashing yourself',
    ],
    tech: ['SHA-256', 'Python', 'Flask', 'HTML / CSS'],
    stat: {
      value: '256-bit',
      label: 'SHA-256 hash stored instead of the password itself',
      source: 'Repository description',
    },
    // NOTE: a Vercel demo existed (password-protection-using-hashing.vercel.app)
    // but returned HTTP 404 when checked in Dec 2026, so no demo button is
    // shown. Redeploy it and add `demo` + `demoLabel` here to bring it back.
    links: {
      github: 'https://github.com/vaishnavi0624/password-protection-using-hashing',
    },
    coast: 'Web & Security Islets',
    accent: '#6d28d9',
    art: 'hashing',
    map: { x: 470, y: 1060, width: 310, rotation: -3 },
  },
  {
    id: 'home',
    name: 'Home Island',
    mapLabel: 'Vaishnavi’s Home Port',
    motto: 'hello → aboard',
    shortLine: 'The maker of all this: AI/ML student, full-stack builder, based in Navi Mumbai.',
    description:
      'This is the house in the middle of the sea. Vaishnavi Jadhav is a B.Tech CSE (AI & ML) student at Saraswati College of Engineering, Kharghar (Mumbai University, 2023–2027), building everything from realtime collaborative tools to econometric pricing engines — with NPTEL Elite certifications in Machine Learning and Distributed Systems, and a finalist presentation at the 21st Aavishkar Research Convention.',
    highlights: [
      'B.Tech CSE (AI & ML) — Saraswati College of Engineering, Kharghar, 2023–2027',
      'NPTEL Elite — Machine Learning & Distributed Systems',
      '21st Aavishkar Research Convention — finalist presenter (Dec 2026)',
      'Based in Navi Mumbai, Maharashtra',
    ],
    tech: ['AI / ML', 'Full-stack web', 'DSA', 'Python', 'Java', 'TypeScript'],
    stat: {
      value: '2023–27',
      label: 'B.Tech CSE (AI & ML), Mumbai University',
      source: 'Résumé',
    },
    links: {
      github: 'https://github.com/vaishnavi0624',
      demo: '/resume.pdf',
      demoLabel: 'Download résumé (PDF)',
    },
    coast: 'Home Port',
    accent: '#db2777',
    art: 'home',
    map: { x: 1200, y: 1170, width: 340, rotation: 1 },
  },
];

/** Coast order for the index/credits view. */
export const coasts = ['Flagship Builds', 'Java Harbours', 'Web & Security Islets', 'Home Port'] as const;

export const projectById = (id: string): Project | undefined => projects.find((p) => p.id === id);

export const neighbour = (id: string, dir: 1 | -1): Project => {
  const i = projects.findIndex((p) => p.id === id);
  const next = (i + dir + projects.length) % projects.length;
  return projects[next];
};
