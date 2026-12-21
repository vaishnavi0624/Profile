/**
 * Vaishnavi's profile — the single source of truth for identity content.
 *
 * Sources (verified Dec 2026):
 *  - GitHub profile / public API: https://github.com/vaishnavi0624
 *    (bio, avatar, public repos; activity is private, no location on GitHub)
 *  - Résumé fallback details supplied by Vaishnavi
 *    (LinkedIn is behind an auth wall, so résumé facts are used there)
 *
 * NOTE: a phone number exists on the résumé but is intentionally NOT
 * published here — the site shows email / GitHub / LinkedIn only.
 */
export const profile = {
  name: 'Vaishnavi Jadhav',
  firstName: 'Vaishnavi',
  role: 'AI & Machine Learning Student · Full-Stack Builder',
  roleShort: 'B.Tech CSE (AIML), Mumbai University',
  location: 'Navi Mumbai, Maharashtra, India',
  email: 'vaishnavij840@gmail.com',
  githubUrl: 'https://github.com/vaishnavi0624',
  githubHandle: 'vaishnavi0624',
  linkedinUrl: 'https://www.linkedin.com/in/vaishnavi-jadhav-v0624',
  linkedinLabel: 'linkedin.com/in/vaishnavi-jadhav-v0624',
  resumeUrl: '/resume.pdf',
  avatarUrl: 'https://avatars.githubusercontent.com/u/196516946?v=4',

  /** From the live GitHub profile. */
  githubBio:
    'Builder & software developer focused on AI/ML, full-stack web development, and turning complex ideas into practical, scalable systems.',

  /** From the résumé summary. */
  summary:
    'Motivated Computer Science student specialising in AI & Machine Learning, with strong foundations in programming, data structures, algorithms, and full-stack web development. NPTEL Elite certified in Distributed Systems and Machine Learning; finalist presenter at the 21st Aavishkar Research Convention (December 2026).',

  focusAreas: ['AI / ML', 'Full-stack web development', 'Data structures & algorithms', 'Scalable systems'],

  education: [
    {
      title: 'B.Tech — Computer Science (AI & ML)',
      place: 'Saraswati College of Engineering, Kharghar · Mumbai University',
      period: '2023 – 2027',
      note: 'Specialising in artificial intelligence and machine learning alongside software engineering.',
    },
    {
      title: 'HSC — Maharashtra State Board',
      place: 'Maharashtra, India',
      period: '2021 – 2022',
      note: '79.33%',
    },
    {
      title: 'SSC — Maharashtra State Board',
      place: 'Maharashtra, India',
      period: '2019 – 2020',
      note: '87.40%',
    },
  ],

  certifications: [
    {
      title: 'NPTEL Elite — Machine Learning',
      note: 'Certified in machine learning fundamentals and practice.',
    },
    {
      title: 'NPTEL Elite — Distributed Systems',
      note: 'Certified in distributed systems design and concepts.',
    },
    {
      title: '21st Aavishkar Research Convention — Finalist Presenter',
      note: 'Presented CodeSync, a collaborative web-based IDE, December 2026.',
    },
  ],

  skills: [
    {
      group: 'Languages',
      items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'HTML / CSS'],
    },
    {
      group: 'AI / ML & Data',
      items: ['Machine Learning', 'Data structures & algorithms', 'Pandas / NumPy', 'Scikit-learn', 'LightGBM', 'Price elasticity & forecasting'],
    },
    {
      group: 'Web & Backend',
      items: ['FastAPI', 'Next.js / React', 'REST APIs', 'PostgreSQL', 'Redis', 'Celery', 'JDBC'],
    },
    {
      group: 'Tools & Platforms',
      items: ['Git & GitHub', 'Docker', 'Linux', 'Playwright'],
    },
  ],
} as const;

export type Profile = typeof profile;
