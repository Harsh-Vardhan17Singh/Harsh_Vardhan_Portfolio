export interface ProfileData {
  name: string;
  monogram: string;
  title: string;
  location: string;
  phone: string;
  email: string;
  portfolioUrl: string;
  summary: string;
  university: {
    name: string;
    degree: string;
    period: string;
    location: string;
    cgpa: string;
    focus: string;
  };
  socials: {
    linkedin: string;
    github: string;
    leetcode: string;
  };
  metrics: {
    value: string;
    numericTarget: number;
    prefix?: string;
    suffix?: string;
    label: string;
    accent: 'neutral' | 'primary' | 'secondary';
  }[];
}

export interface ProjectItem {
  id: string;
  tag: string;
  stackLabel: string;
  date: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  githubUrl: string;
  liveUrl?: string;
  demoType: 'panopticon' | 'echostream';
  architecture: string;
  capabilities: string;
  highlights: string[];
  techStack: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  role: string;
  location: string;
  badge: string;
  stepPct: string;
  accent: 'primary' | 'secondary';
  bullets: string[];
  stack: string[];
}

export interface ResearchItem {
  id: string;
  category: string;
  year: string;
  title: string;
  summary: string;
  accent: 'primary' | 'secondary';
  methodology: string[];
  keyFindings: string[];
  simulationType: 'nids' | 'signature';
}

export interface SkillCardItem {
  id: string;
  category: string; // space-separated filter tags: ai fullstack security core
  eyebrow: string;
  title: string;
  subtitle: string;
  accent: 'primary' | 'secondary';
  proficiency: number;
  usedIn: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  domain: string;
  summary: string;
}

export const PROFILE: ProfileData = {
  name: 'Harsh Vardhan Singh',
  monogram: 'HVS // 2026',
  title: 'AI/ML Engineer | Full Stack Developer',
  location: 'Greater Noida, India',
  phone: '+91 6375630121',
  email: 'harshatwork171827@gmail.com',
  portfolioUrl: 'https://harsh-vardhan-portfolio-nu.vercel.app/',
  summary:
    'Computer Science undergraduate with hands-on experience in full stack development, AI-powered applications, REST API development, and machine learning. Experienced in integrating LLMs, building scalable web applications, and developing graph-based intelligence systems.',
  university: {
    name: 'IILM University',
    degree: 'B.Tech in Computer Science Engineering',
    period: '2024 – 2028 (Expected)',
    location: 'Greater Noida, India',
    cgpa: '9.04',
    focus: 'Artificial Intelligence, Machine Learning, Full Stack Development, and Problem Solving.',
  },
  // Verified live profile and social URLs
  socials: {
    linkedin: 'https://www.linkedin.com/in/harsh-vardhan-singh/',
    github: 'https://github.com/Harsh-Vardhan17Singh',
    leetcode: 'https://leetcode.com/u/Harsh_Vardhan_Singh171827/',
  },
  metrics: [
    {
      value: '150+',
      numericTarget: 150,
      suffix: '+',
      label: 'LeetCode Solved',
      accent: 'neutral',
    },
    {
      value: '+20%',
      numericTarget: 20,
      prefix: '+',
      suffix: '%',
      label: 'AI Response Lift',
      accent: 'primary',
    },
    {
      value: '10s',
      numericTarget: 10,
      suffix: 's',
      label: 'SaaS Gen Target',
      accent: 'secondary',
    },
  ],
};

export const MARQUEE_ITEMS: string[] = [
  'LENOVO LEAP HACKATHON · 4TH PLACE',
  'GRAPHSAGE EMBEDDINGS',
  'NEO4J GRAPH INTELLIGENCE',
  'FASTAPI & FLASK',
  'NEXT.JS & TYPESCRIPT',
  'LLM INTEGRATION',
  'LOUVAIN CLUSTERING',
  'NODE.JS REST APIS',
  'NETWORK INTRUSION DETECTION',
  '150+ LEETCODE (C++ / SQL)',
  '9.04 CGPA · B.TECH CSE',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'panopticon',
    tag: 'GRAPH INTELLIGENCE',
    stackLabel: 'NEXT.JS · TYPESCRIPT · FASTAPI',
    date: 'AUG 2026',
    title: 'Panopticon — Intelligent Payment Graph AI',
    summary:
      'Built a relationship-driven investigation platform across connected payment entities, uniting GraphSAGE embeddings with interactive filtering and evidence workflows.',
    image: '/images/panopticon.png',
    imageAlt: 'Panopticon Intelligent Payment Graph AI platform screenshot',
    imageCaption: 'NEO4J · GRAPHSAGE · LOUVAIN',
    githubUrl: 'https://github.com/Harsh-Vardhan17Singh/Panopticon_Graph_AI',
    liveUrl: 'https://panopticongraphai.vercel.app/',
    demoType: 'panopticon',
    architecture:
      'Modeled six core entity types in Neo4j and implemented GraphSAGE inductive node embeddings paired with Louvain community detection for unsupervised fraud ring discovery.',
    capabilities:
      'Interactive graph exploration, multi-hop relationship filtering, evidence inspection panels, risk scoring, and low-latency FastAPI inference endpoints.',
    highlights: [
      'Modeled 6 core payment entity types with typed relationship edges in Neo4j.',
      'Trained GraphSAGE embeddings + Louvain community clustering to flag suspicious rings.',
      'Built Next.js + TypeScript investigation workspace with evidence views & hop filtering.',
    ],
    techStack: ['Next.js', 'TypeScript', 'FastAPI', 'Neo4j', 'GraphSAGE', 'Louvain'],
  },
  {
    id: 'echostream',
    tag: 'AI SAAS PLATFORM',
    stackLabel: 'FLASK · PYTHON · LLM APIS',
    date: 'APR 2026',
    title: 'EchoStream — AI Content Repurposing SaaS',
    summary:
      'Developed and deployed an automated AI SaaS platform that transforms a single long-form source into five platform-ready output formats targeting a 10-second turnaround.',
    image: '/images/echostream.jpg',
    imageAlt: 'EchoStream AI Content Repurposing SaaS platform screenshot',
    imageCaption: 'FLASK · PYTHON · LLM APIS',
    githubUrl: 'https://github.com/Harsh-Vardhan17Singh/Micro-Saas-Repurposing',
    liveUrl: 'https://micro-saas-repurposing.vercel.app/',
    demoType: 'echostream',
    architecture:
      'Flask orchestration layer driving parallel prompt pipelines across LLM APIs with structured output schemas, persistent storage, and deployment-ready webhooks.',
    capabilities:
      'Simultaneous 5-format synthesis (LinkedIn, X Thread, Blog, Digest, Script) with tone adaptation, one-click export, and sub-10s generation target.',
    highlights: [
      'Automated content generation across 5 distinct distribution formats from 1 input.',
      'Engineered concurrent LLM orchestration targeting a 10-second generation turnaround.',
      'Integrated generation, storage, and deployment-ready multi-platform publishing workflows.',
    ],
    techStack: ['Flask', 'Python', 'HTML/CSS', 'JavaScript', 'LLM APIs'],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'abreonix',
    period: 'JUN – AUG 2026',
    company: 'Abreonix CyberSecurity',
    role: 'AI & Full Stack Development',
    location: 'REMOTE · AI & FULL STACK',
    badge: '+20% AI Accuracy',
    stepPct: '26%',
    accent: 'primary',
    bullets: [
      'Developed frontend components and contributed to backend development for an AI-enabled cybersecurity platform.',
      'Integrated frontend components with Node.js backend APIs and LLM-powered responses.',
      'Performed structured AI response testing and contributed to a 20% improvement in AI responses.',
      'Collaborated on debugging, API testing, AI development, and end-to-end system integration.',
    ],
    stack: ['Node.js', 'LLM Integration', 'REST APIs', 'Frontend UI', 'AI Evaluation'],
  },
  {
    id: 'rajsoft',
    period: 'JAN – FEB 2026',
    company: 'RajSoftTravel — Tourism Website',
    role: 'Freelance Full Stack Developer',
    location: 'REMOTE · FREELANCE FULL STACK',
    badge: '+30% Efficiency',
    stepPct: '63%',
    accent: 'secondary',
    bullets: [
      'Contributed to backend development for a tourism website using Node.js.',
      'Developed REST APIs and improved data handling efficiency by approximately 30%.',
      'Optimized backend performance to reliably support over 100 daily user interactions.',
      'Collaborated on frontend-backend integration and resolved production development issues.',
    ],
    stack: ['Node.js', 'REST APIs', 'JavaScript', 'Query Optimization', 'Integration'],
  },
  {
    id: 'iilm',
    period: '2024 – 2028',
    company: 'IILM University',
    role: 'B.Tech CSE · 9.04 CGPA',
    location: 'GREATER NOIDA · B.TECH CSE',
    badge: '9.04 CGPA',
    stepPct: '100%',
    accent: 'primary',
    bullets: [
      'Academic focus on Artificial Intelligence, Machine Learning, Full Stack Development, and Problem Solving.',
      'Solved 150+ coding problems on LeetCode, including 100+ in C++ and 25+ in SQL.',
      'Conducted academic research on Machine Learning-Based Network Intrusion Detection and AI-Based Digital Signature Verification.',
    ],
    stack: ['C++', 'Python', 'DSA', 'SQL', 'AI/ML Research'],
  },
];

export const RESEARCH_PROJECTS: ResearchItem[] = [
  {
    id: 'nids',
    category: 'NETWORK SECURITY · 2026',
    year: '2026',
    title: 'ML-Based Network Intrusion Detection System (NIDS)',
    summary:
      'Conducted research on machine learning techniques for detecting and classifying malicious network traffic, investigating feature selection and dataset characteristics.',
    accent: 'secondary',
    methodology: [
      'Analyzed network packet flow characteristics and engineered statistical traffic features.',
      'Applied data normalization, class balancing, and dimensionality-aware feature selection.',
      'Benchmarked supervised classification pipelines across varied attack signatures and benign baselines.',
    ],
    keyFindings: [
      'Feature selection significantly reduces inference latency while maintaining high recall on anomalous traffic.',
      'Dataset distribution imbalance strongly influences false-positive rates across minority attack classes.',
    ],
    simulationType: 'nids',
  },
  {
    id: 'signature',
    category: 'CRYPTOGRAPHIC AUTH · 2026',
    year: '2026',
    title: 'AI-Based Digital Signature Verification',
    summary:
      'Conducted academic research combining artificial intelligence with cryptographic authentication to improve the reliability and security of digital verification systems.',
    accent: 'primary',
    methodology: [
      'Investigated hybrid verification combining cryptographic hash/key validation with AI anomaly scoring.',
      'Evaluated identity authentication robustness against forged and replayed verification artifacts.',
      'Designed multi-stage confidence thresholds to harden automated verification pipelines.',
    ],
    keyFindings: [
      'Coupling deterministic cryptographic checks with learned behavioral verification improves tamper resilience.',
      'Confidence calibration reduces verification friction without weakening security guarantees.',
    ],
    simulationType: 'signature',
  },
];

export const SKILLS: SkillCardItem[] = [
  {
    id: 'python-fastapi',
    category: 'ai fullstack',
    eyebrow: 'CORE · AI & BACKEND',
    title: 'Python & FastAPI',
    subtitle: 'Flask, REST APIs, ML pipelines',
    accent: 'primary',
    proficiency: 94,
    usedIn: ['Panopticon', 'EchoStream', 'NIDS Research'],
  },
  {
    id: 'graphsage-louvain',
    category: 'ai',
    eyebrow: 'GRAPH INTELLIGENCE',
    title: 'GraphSAGE & Louvain',
    subtitle: 'Node embeddings & clustering',
    accent: 'secondary',
    proficiency: 89,
    usedIn: ['Panopticon Payment Graph AI'],
  },
  {
    id: 'llm-integration',
    category: 'ai',
    eyebrow: 'GENERATIVE AI',
    title: 'LLM Integration',
    subtitle: '+20% response accuracy lift',
    accent: 'primary',
    proficiency: 92,
    usedIn: ['Abreonix CyberSecurity', 'EchoStream'],
  },
  {
    id: 'nextjs-ts',
    category: 'fullstack',
    eyebrow: 'FRONTEND SYSTEM',
    title: 'Next.js & TypeScript',
    subtitle: 'HTML, CSS, Vercel deploys',
    accent: 'secondary',
    proficiency: 90,
    usedIn: ['Panopticon UI', 'Portfolio Architecture'],
  },
  {
    id: 'nodejs-js',
    category: 'fullstack',
    eyebrow: 'BACKEND RUNTIME',
    title: 'Node.js & JavaScript',
    subtitle: '+30% API handling efficiency',
    accent: 'primary',
    proficiency: 91,
    usedIn: ['Abreonix CyberSecurity', 'RajSoftTravel'],
  },
  {
    id: 'cpp-dsa',
    category: 'core fullstack',
    eyebrow: 'ALGORITHMS',
    title: 'C++ & DSA',
    subtitle: '150+ LeetCode (100+ C++)',
    accent: 'secondary',
    proficiency: 88,
    usedIn: ['Competitive Programming', 'Algorithm Design'],
  },
  {
    id: 'neo4j-sql',
    category: 'security fullstack',
    eyebrow: 'DATABASES',
    title: 'Neo4j & SQL',
    subtitle: 'Graph modeling & 25+ SQL',
    accent: 'primary',
    proficiency: 87,
    usedIn: ['Panopticon', 'SQL Problem Solving'],
  },
  {
    id: 'nids-signatures',
    category: 'security',
    eyebrow: 'CYBERSECURITY',
    title: 'NIDS & Signatures',
    subtitle: 'Traffic analysis & auth',
    accent: 'secondary',
    proficiency: 86,
    usedIn: ['NIDS Research', 'Digital Signature Auth'],
  },
];

export const SKILL_CATEGORIES_FULL = [
  { group: 'Languages', items: ['C++', 'Python', 'JavaScript', 'TypeScript', 'SQL'] },
  { group: 'Frontend', items: ['HTML', 'CSS', 'Next.js'] },
  { group: 'Backend', items: ['Node.js', 'Flask', 'FastAPI', 'REST APIs'] },
  { group: 'AI / ML', items: ['Machine Learning', 'LLM Integration', 'GraphSAGE', 'Louvain Community Detection'] },
  { group: 'Cybersecurity', items: ['Network Intrusion Detection Systems', 'Network Traffic Analysis', 'Digital Signatures'] },
  { group: 'Databases & Tools', items: ['Neo4j', 'SQL', 'GitHub', 'Vercel', 'Data Structures & Algorithms'] },
];

export interface AchievementItem {
  id: string;
  metric: string;
  title: string;
  detail: string;
  progress: number;
  accent: 'primary' | 'secondary';
  badge?: string;
  photos?: { src: string; caption: string }[];
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'lenovo-leap',
    metric: '4th',
    title: 'Lenovo LEAP Hackathon 2026',
    detail:
      'Secured 4th Position at Lenovo LEAP Hackathon 2026 (AKTU New Campus, Lucknow, Sep 2026) — awarded Certificate of Excellence & Lenovo prize.',
    progress: 96,
    accent: 'secondary',
    badge: 'AKTU LUCKNOW · SEP 2026',
    photos: [
      {
        src: '/images/hackathon/lenovo-leap-stage.jpg',
        caption: 'Award Ceremony at AKTU New Campus, Lucknow · Lenovo & BharatCares (18 Sep 2026)',
      },
      {
        src: '/images/hackathon/lenovo-leap-portrait.jpg',
        caption: 'Holding Certificate of Excellence & Lenovo Prize Kit (#CodeWithPurpose)',
      },
      {
        src: '/images/hackathon/lenovo-leap-certificate.jpg',
        caption: 'Certificate of Excellence — 4th Position · AI in Education & Skilling',
      },
    ],
  },
  {
    id: 'leetcode',
    metric: '150+',
    title: 'LeetCode Problems Solved',
    detail: '100+ solved in C++ and 25+ in SQL with strong algorithmic problem-solving fundamentals.',
    progress: 82,
    accent: 'primary',
  },
  {
    id: 'platforms',
    metric: '2x',
    title: 'Production AI Platforms',
    detail: 'Built and deployed an AI-powered SaaS application (EchoStream) and a graph-based intelligence platform (Panopticon).',
    progress: 92,
    accent: 'secondary',
  },
  {
    id: 'research',
    metric: '2',
    title: 'Academic Security Research',
    detail: 'Conducted research on AI-based Digital Signature Verification and ML-based Network Intrusion Detection.',
    progress: 88,
    accent: 'primary',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'gfg-python',
    title: 'Python Programming',
    issuer: 'GeeksforGeeks',
    domain: 'Language & Automation',
    summary: 'Completed foundational to advanced Python programming modules covering data structures, OOP, and scripting.',
  },
  {
    id: 'infosys-c',
    title: 'C Programming',
    issuer: 'Infosys',
    domain: 'Systems Foundations',
    summary: 'Mastered low-level memory concepts, pointers, structured programming, and algorithmic problem solving in C.',
  },
  {
    id: 'cisco-internship',
    title: 'Cisco Virtual Internship',
    issuer: 'Cisco Academy',
    domain: 'Networking & Security',
    summary: 'Hands-on virtual internship exploring network architecture, traffic protocols, and enterprise cybersecurity.',
  },
  {
    id: 'udemy-web',
    title: 'Web Development Course',
    issuer: 'Udemy · Hitesh Choudhary',
    domain: 'Full Stack Engineering',
    summary: 'Comprehensive modern web engineering curriculum spanning frontend architecture, Node.js APIs, and deployment.',
  },
];
