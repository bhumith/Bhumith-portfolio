// Single source of truth — update your links, works, or experience anytime.

export const PORTFOLIO = {
  name: 'Bhumith',
  subtitle: 'Backend Engineer · 2nd Year EC · Co-Founder, KiksStudios LLP',
  introStatement:
    'Second-year Electronics & Communication Engineering student. I engineer backends that stay fast under pressure, co-founded KiksStudios LLP, learn DevOps, and build Recyklo quietly.',

  studio: {
    name: 'KiksStudios LLP',
    url: 'https://www.kiksstudios.com',
    displayUrl: 'www.kiksstudios.com',
    role: 'Co-Founder',
    statement:
      'Our own studio. Concept to production — clean architecture underneath, disciplined craft on top.',
    facts: [
      { label: 'ROLE', value: 'Co-Founder & Engineering' },
      { label: 'FOCUS', value: 'Digital Products & Systems' },
      { label: 'DOMAIN', value: 'www.kiksstudios.com' },
    ],
  },

  stealth: {
    name: 'Recyklo',
    index: '03',
    status: 'In Development',
    line: 'Something in the works. Not ready to talk about it yet.',
    coords: 'REDACTED // ACCESS RESTRICTED',
  },

  // Clean monochrome interactive API routes for the Backend chapter
  endpoints: [
    {
      id: 'identity',
      method: 'GET',
      path: '/v1/bhumith',
      status: '200 OK',
      latency: '11ms',
      payload: {
        name: 'Bhumith',
        year: '2nd Year — Electronics & Communication Engineering',
        core: 'Backend Engineering',
        company: 'KiksStudios LLP (www.kiksstudios.com)',
        role: 'Co-Founder',
        learning: 'DevOps',
        stealth: 'Recyklo',
      },
    },
    {
      id: 'systems',
      method: 'GET',
      path: '/v1/backend/standards',
      status: '200 OK',
      latency: '9ms',
      payload: {
        apis: 'Deterministic contracts, strict validation, predictable errors',
        data: 'Normalized schemas, intentional indexing, transactional writes',
        security: 'Stateless auth, scoped permissions, boundary rate limits',
        runtime: 'Structured telemetry and clean failure recovery',
      },
    },
    {
      id: 'devops',
      method: 'GET',
      path: '/v1/devops/track',
      status: '200 OK',
      latency: '14ms',
      payload: {
        stage: 'Actively learning',
        stack: ['Linux', 'Docker', 'CI/CD', 'Nginx', 'Cloud Deployment'],
        goal: 'Own the entire path from source code to production uptime.',
      },
    },
    {
      id: 'recyklo',
      method: 'GET',
      path: '/v1/recyklo',
      status: '403 FORBIDDEN',
      latency: '4ms',
      payload: {
        project: 'Recyklo',
        visibility: 'Private',
        details: null,
      },
    },
  ],

  // Pinned horizontal editorial reel — exact requested order (3 plates)
  disciplines: [
    {
      num: '01',
      title: 'Electronics & Communication Engineering',
      tag: '2nd Year',
      summary:
        'Formal training in signals, hardware logic, and communication theory — shaping how I reason about latency, interfaces, and resilient systems.',
      meta: 'B.Tech ECE · Year 02',
    },
    {
      num: '02',
      title: 'Backend Engineering',
      tag: 'Core',
      summary:
        'Designing APIs, authentication systems, data models, and service layers built for clarity, reliability, and speed under load.',
      meta: 'REST · Auth · Databases · Caching · Architecture',
    },
    {
      num: '03',
      title: 'DevOps',
      tag: 'Learning',
      summary:
        'Extending beyond application code into containerization, Linux administration, automated CI/CD pipelines, and production deployments.',
      meta: 'Docker · Linux · CI/CD · Reverse Proxies · Infra',
    },
  ],

  // Chapter 05 — Selected Works (edit or add your projects anytime)
  works: [
    {
      id: 'kiksstudios-llp',
      num: '01',
      title: 'KiksStudios LLP',
      type: 'Studio · Company',
      year: 'Present',
      summary:
        'Co-founded our studio to engineer and ship full-cycle digital products, backend architectures, and production platforms.',
      stack: 'Backend · Product Engineering · Delivery',
      href: 'https://www.kiksstudios.com',
      linkLabel: 'www.kiksstudios.com',
    },
    {
      id: 'iict',
      num: '02',
      title: 'IICT',
      type: 'Event · IISc Bangalore',
      year: 'Annual',
      summary:
        'Indian Institute of Compilers Tech — an annual event at IISc Bangalore handled completely end-to-end by our team every year.',
      stack: 'IISc Bangalore · Full Event Execution · Operations',
    },
    {
      id: 'backend-core',
      num: '03',
      title: 'Backend Systems & API Architecture',
      type: 'Engineering',
      year: 'Ongoing',
      summary:
        'Production-grade REST services, JWT/session authentication, normalized database schemas, rate limiting, and resilient server workflows.',
      stack: 'APIs · Auth · Databases · System Design',
    },
    {
      id: 'recyklo-work',
      num: '04',
      title: 'Recyklo',
      type: 'Stealth',
      year: 'In Progress',
      summary:
        'Currently in quiet development. Architecture and details remain private until release.',
      stack: 'Classified',
      redacted: true,
    },
    {
      id: 'devops-lab',
      num: '05',
      title: 'DevOps & Deployment Lab',
      type: 'Infrastructure',
      year: '2026',
      summary:
        'Hands-on learning track building multi-stage Docker images, Linux server setups, reverse proxies, and automated CI/CD pipelines.',
      stack: 'Docker · Linux · CI/CD · Nginx',
    },
  ],

  // Chapter 05 — Experience & Timeline (add internships or roles anytime)
  experience: [
    {
      period: 'Present',
      role: 'Co-Founder & Backend Engineer',
      org: 'KiksStudios LLP',
      location: 'www.kiksstudios.com',
      href: 'https://www.kiksstudios.com',
      detail:
        'Leading backend architecture, technical scoping, and end-to-end engineering delivery across studio projects.',
    },
    {
      period: 'Annual',
      role: 'Core Organizer & Operations',
      org: 'IICT · IISc Bangalore',
      location: 'Bengaluru',
      detail:
        'Handling Indian Institute of Compilers Tech completely end-to-end every year at IISc Bangalore.',
    },
    {
      period: 'Present',
      role: 'Builder',
      org: 'Recyklo (Stealth)',
      location: 'Private',
      detail:
        'Designing and engineering a stealth-stage product behind closed doors.',
    },
    {
      period: '2024 — Present',
      role: 'B.Tech — Electronics & Communication Engineering',
      org: '2nd Year Undergraduate',
      location: 'ECE',
      detail:
        'Studying circuits, signals, and communication systems while actively building production software and learning DevOps.',
    },
  ],

  // Replace placeholders with your actual social links and email
  links: {
    studio: 'https://www.kiksstudios.com',
    email: 'bhumith@kiksstudios.com',
    github: 'https://github.com/bhumith',
    linkedin: 'https://linkedin.com/in/bhumith',
    x: 'https://x.com/bhumith',
  },
};
