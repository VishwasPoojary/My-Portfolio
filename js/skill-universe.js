/**
 * SKILL-UNIVERSE.JS
 * Interactive Technology Network ("Skill Universe") + Categorized Classic View
 * Vishwas J Portfolio — Grounded strictly in verified portfolio & resume facts
 */

(function (global) {
  'use strict';

  const WORLD_W = 1000;
  const WORLD_H = 680;
  const CORE_X = 500;
  const CORE_Y = 340;

  const CATEGORIES = Object.freeze([
    { id: 'all', label: 'All Stack' },
    { id: 'programming', label: 'Programming Languages' },
    { id: 'frontend', label: 'Frontend Development' },
    { id: 'backend', label: 'Backend Development' },
    { id: 'databases', label: 'Databases' },
    { id: 'tools', label: 'Development Tools' },
    { id: 'other', label: 'Security & Concepts' },
  ]);

  const CATEGORY_LABELS = Object.freeze(
    CATEGORIES.reduce((acc, c) => {
      acc[c.id] = c.label;
      return acc;
    }, {})
  );

  const PROJECTS = Object.freeze({
    adaptiq: {
      id: 'adaptiq',
      title: 'AdaptIQ',
      category: 'Adaptive Learning',
      summary: 'Adaptive web learning platform with personalized quizzes and interactive study flows.',
    },
    cyberoptimus: {
      id: 'cyberoptimus',
      title: 'CyberOptimus',
      category: 'Security Assessment',
      summary: 'AI-assisted cybersecurity platform with website scanner, phishing checks, password checker & file analyzer.',
    },
    techmanthan: {
      id: 'techmanthan',
      title: 'Tech Manthan 6.0',
      category: 'Event Web Portal',
      summary: 'College technical fest website providing event schedules, competition info & participant registration.',
    },
    quizmaster: {
      id: 'quizmaster',
      title: 'Quiz Master',
      category: 'Interactive Quiz',
      summary: 'Interactive web quiz application built for technical and educational assessments.',
    },
  });

  const SKILL_LOGOS = Object.freeze({
    python: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M15.88 3C10.94 3 11.25 5.14 11.25 5.14l.01 2.22h4.71v.67H9.4C6.24 8.03 3.5 9.93 3.5 14.53c0 4.6 2.38 6.46 5.54 6.46h1.63v-3.1c0-1.97 1.7-3.71 3.74-3.71h6.35c1.73 0 3.12-1.43 3.12-3.16V6.21C23.88 4.49 21.37 3 15.88 3Zm-2.66 2.02a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1Z" fill="#3776AB"/>
      <path d="M16.12 29c4.94 0 4.63-2.14 4.63-2.14l-.01-2.22h-4.71v-.67h6.57c3.16 0 5.9-1.9 5.9-6.5 0-4.6-2.38-6.46-5.54-6.46h-1.63v3.1c0 1.97-1.7 3.71-3.74 3.71h-6.35c-1.73 0-3.12 1.43-3.12 3.16v4.81C8.12 27.51 10.63 29 16.12 29Zm2.66-2.02a1.05 1.05 0 1 1 0-2.1 1.05 1.05 0 0 1 0 2.1Z" fill="#FFD43B"/>
    </svg>`,
    java: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M12.2 21.3s-1.2.7.85.94c2.48.28 3.75.24 6.48-.27 0 0 .72.45 1.72.84-6.11 2.62-13.84-.15-9.05-1.51Zm-.75-3.42s-1.35.99.71 1.21c2.65.27 4.74.3 8.36-.4 0 0 .5.5 1.28.78-7.4 2.16-15.64.17-10.35-1.59Z" fill="#0284C7"/>
      <path d="M17.35 12.26c1.5 1.74-.4 3.31-.4 3.31s3.82-1.97 2.06-4.44c-1.63-2.3-2.89-3.44 3.9-7.38 0 0-10.66 2.66-5.56 8.51Z" fill="#EA580C"/>
      <path d="M24.9 24.4s.88.72-.97 1.28c-3.52 1.07-14.66 1.39-17.75.04-1.11-.48.97-1.16 1.63-1.3.68-.15 1.07-.12 1.07-.12-1.23-.87-7.95 1.7-3.41 2.44 12.37 2 22.54-.9 19.43-2.34Z" fill="#0284C7"/>
      <path d="M13.5 14.34s-6.06 1.44-2.15 1.96c1.65.22 4.94.17 8.01-.09 2.51-.21 5.03-.66 5.03-.66s-.88.38-1.52.81c-6.16 1.62-18.06.87-14.63-.79 2.9-1.4 5.26-1.23 5.26-1.23Z" fill="#0284C7"/>
      <path d="M18.92 4.8c-2.64 2.46-1.13 4.86-.05 6.32.78 1.07-.26 2.28-.26 2.28s2.48-1.28 1.34-2.88c-1.06-1.5-1.88-2.25 1.54-4.82-.98-.1-1.93-.51-2.57-.9Z" fill="#F97316"/>
    </svg>`,
    javascript: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="3.5" y="3.5" width="25" height="25" rx="5" fill="#F7DF1E"/>
      <path d="M17.2 21.8c.46.75 1.05 1.3 2.1 1.3.88 0 1.44-.44 1.44-1.05 0-.73-.58-.99-1.56-1.42l-.54-.23c-1.54-.66-2.57-1.48-2.57-3.22 0-1.6 1.22-2.82 3.13-2.82 1.36 0 2.34.47 3.04 1.71l-1.66 1.07c-.37-.66-.76-.92-1.38-.92-.63 0-1.03.4-1.03.92 0 .64.4.9 1.32 1.3l.54.23c1.82.78 2.85 1.58 2.85 3.37 0 1.93-1.52 2.98-3.55 2.98-1.99 0-3.28-.95-3.91-2.19l1.82-1.03Zm-6.6.2c.35.62.67 1.15 1.44 1.15.74 0 1.2-.29 1.2-1.41v-7.61h2.25v7.64c0 2.32-1.36 3.38-3.35 3.38-1.8 0-2.84-.93-3.37-2.05l1.83-1.1Z" fill="#111827"/>
    </svg>`,
    sql: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <ellipse cx="16" cy="8" rx="10" ry="3.8" fill="#A855F7" fill-opacity="0.28" stroke="#A855F7" stroke-width="1.8"/>
      <path d="M6 8v5.5c0 2.1 4.48 3.8 10 3.8s10-1.7 10-3.8V8" stroke="#A855F7" stroke-width="1.8"/>
      <path d="M6 13.5V19c0 2.1 4.48 3.8 10 3.8s10-1.7 10-3.8v-5.5" stroke="#38BDF8" stroke-width="1.8"/>
      <path d="M6 19v5c0 2.1 4.48 3.8 10 3.8s10-1.7 10-3.8v-5" stroke="#A855F7" stroke-width="1.8"/>
    </svg>`,
    html5: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M5.2 4h21.6l-1.97 22.1L16 28.6l-8.83-2.5L5.2 4Z" fill="#E34F26"/>
      <path d="M16 5.8v20.9l7.16-2.02L24.85 5.8H16Z" fill="#EF652A"/>
      <path d="M16 12.2h-4.7l-.32-3.4H16V6.1H8.2l.82 8.8H16v-2.7Zm0 7.75-.02.01-3.18-.86-.2-2.25H9.88l.39 4.39 5.71 1.59.02-.01v-2.87Z" fill="#EBEBEB"/>
      <path d="M16 12.2v2.7h3.3l-.31 3.45-2.99.81v2.87l5.5-1.52.68-8.31H16Zm0-6.1v2.7h7.36l.24-2.7H16Z" fill="#FFFFFF"/>
    </svg>`,
    css3: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M5.2 4h21.6l-1.97 22.1L16 28.6l-8.83-2.5L5.2 4Z" fill="#264DE4"/>
      <path d="M16 5.8v20.9l7.16-2.02L24.85 5.8H16Z" fill="#2965F1"/>
      <path d="M9.4 11.4H16v2.65h-3.6l.24 2.55H16v2.6H10.1l-.35-3.95h2.6l.11 1.25.02.02H16v-2.4H9.64L9.4 11.4Zm.7 9.65 5.9 1.63v-2.86l-3.18-.86-.19-2.16H9.88l.22 4.25Z" fill="#EBEBEB"/>
      <path d="M16 6.1v2.7h7.15l-.24 2.6H16v2.65h6.66l-.61 6.85-6.05 1.67v2.86l6.25-1.73.92-10.35L23.8 6.1H16Z" fill="#FFFFFF"/>
    </svg>`,
    'responsive-ui': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="3.5" y="6" width="19" height="14" rx="2.5" stroke="#818CF8" stroke-width="2" fill="#818CF8" fill-opacity="0.14"/>
      <path d="M9.5 24h7M13 20v4" stroke="#818CF8" stroke-width="2" stroke-linecap="round"/>
      <rect x="20" y="11" width="8.5" height="15" rx="2" fill="var(--surface-card-solid)" stroke="#38BDF8" stroke-width="2"/>
      <circle cx="24.25" cy="23.2" r="0.9" fill="#38BDF8"/>
    </svg>`,
    flask: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M12.5 5h7M13.5 5v6.2L7.3 22.8A2.8 2.8 0 0 0 9.76 27h12.48a2.8 2.8 0 0 0 2.46-4.2L18.5 11.2V5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M9.6 20.5c2.2-1.2 4.3 1.1 6.6.2 2.2-.8 4.1-1.6 6.2-.2l1.6 2.8a2.2 2.2 0 0 1-1.92 3.2H9.92A2.2 2.2 0 0 1 8 23.3l1.6-2.8Z" fill="#10B981" fill-opacity="0.72"/>
    </svg>`,
    sqlite: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="4.5" y="4.5" width="23" height="23" rx="5.5" fill="#0EA5E9" fill-opacity="0.16" stroke="#38BDF8" stroke-width="1.8"/>
      <path d="M21.8 8.8c-4.7 1.6-8.4 6.6-10.3 13.7.7-2.6 2-5.1 3.7-7.1l2.8.4c-1.8 1.9-3.1 4.1-3.9 6.6 1.6-1.4 3.5-2.6 5.6-3.4l-1.5-1.1 2.8-1c1.3-2.6 1.6-5.7.8-8.1Z" fill="#38BDF8"/>
    </svg>`,
    firebase: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M7.2 23.2 10.6 4.8c.2-.9 1.4-1.1 1.8-.3l3.4 6.4 3.9-3.9c.6-.6 1.6-.3 1.8.5l3.3 15.7-8.8 5-8.8-5Z" fill="#FFA000"/>
      <path d="m7.2 23.2 11.1-11.2 1.4-4.9c.3-.8 1.4-.9 1.8-.1l3.3 16.2-8.8 5-8.8-5Z" fill="#F57C00"/>
      <path d="m7.2 23.2 13.9-13.8c.5-.5 1.3-.2 1.5.5l2.2 13.3-8.8 5-8.8-5Z" fill="#FFCA28"/>
    </svg>`,
    git: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="16" y="3.2" width="18.1" height="18.1" rx="3.2" transform="rotate(45 16 3.2)" fill="#F05032"/>
      <path d="m12.8 8.7 3.2 3.2m0 0v8.2m0-8.2 3.4 3.4" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
      <circle cx="16" cy="11.9" r="2" fill="#FFFFFF"/>
      <circle cx="16" cy="20.4" r="2" fill="#FFFFFF"/>
      <circle cx="19.8" cy="15.7" r="2" fill="#FFFFFF"/>
    </svg>`,
    github: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path fill-rule="evenodd" clip-rule="evenodd" d="M16 4C9.37 4 4 9.5 4 16.3c0 5.44 3.44 10.04 8.21 11.67.6.11.82-.27.82-.59 0-.29-.01-1.06-.02-2.08-3.34.74-4.04-1.65-4.04-1.65-.55-1.42-1.33-1.8-1.33-1.8-1.09-.76.08-.75.08-.75 1.2.09 1.84 1.27 1.84 1.27 1.07 1.88 2.81 1.34 3.5 1.02.11-.8.42-1.34.76-1.65-2.66-.31-5.47-1.37-5.47-6.08 0-1.34.47-2.44 1.24-3.3-.12-.31-.54-1.57.12-3.26 0 0 1.01-.33 3.3 1.26a11.3 11.3 0 0 1 6 0c2.29-1.59 3.3-1.26 3.3-1.26.66 1.69.24 2.95.12 3.26.77.86 1.24 1.96 1.24 3.3 0 4.72-2.81 5.77-5.49 6.07.43.38.82 1.13.82 2.28 0 1.65-.02 2.98-.02 3.38 0 .33.22.71.83.59C24.56 26.34 28 21.74 28 16.3 28 9.5 22.63 4 16 4Z" fill="currentColor"/>
    </svg>`,
    vscode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M23.5 4.2 12.1 14.9 6.7 10.8 4.2 12.1v7.8l2.5 1.3 5.4-4.1 11.4 10.7L27.8 25.8V6.2L23.5 4.2Zm-.3 6.2v11.2L16.3 16l6.9-5.6Z" fill="#22A7F2"/>
      <path d="M23.5 4.2 27.8 6.2v19.6l-4.3 2V4.2Z" fill="#007ACC"/>
    </svg>`,
    'web-security': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 3.5 6 7.8v7.6c0 6.3 4.25 11.9 10 13.4 5.75-1.5 10-7.1 10-13.4V7.8L16 3.5Z" fill="#10B981" fill-opacity="0.18" stroke="#10B981" stroke-width="2" stroke-linejoin="round"/>
      <path d="m12 16.2 2.7 2.8 5.6-5.8" stroke="#34D399" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  });

  const SKILLS = [
    {
      id: 'python',
      name: 'Python',
      shortLabel: 'Python',
      category: 'programming',
      x: 365,
      y: 220,
      purpose: 'High-level programming language used for backend logic, scripting, and security analysis workflows.',
      usage: 'Used to build backend evaluation logic in CyberOptimus and studied through the SWAYAM NPTEL Python for Data Science (Elite) credential.',
      related: ['flask', 'sql', 'sqlite', 'web-security', 'vscode'],
      projects: ['cyberoptimus'],
      aliases: ['python', 'py'],
    },
    {
      id: 'java',
      name: 'Java',
      shortLabel: 'Java',
      category: 'programming',
      x: 210,
      y: 135,
      purpose: 'Object-oriented programming language used for structured software engineering and core computer science coursework.',
      usage: 'Listed under Programming on Vishwas J’s downloadable resume and practiced as part of BCA academic software coursework.',
      related: ['python', 'javascript', 'git'],
      projects: [],
      aliases: ['java'],
    },
    {
      id: 'javascript',
      name: 'JavaScript',
      shortLabel: 'JavaScript',
      category: 'programming',
      x: 635,
      y: 220,
      purpose: 'Core web scripting language powering dynamic DOM interactions, client-side state, and interactive web features.',
      usage: 'Drives interactive UI workflows in AdaptIQ, Tech Manthan 6.0, Quiz Master, CyberOptimus, this portfolio, and frontend components during his InAmigos Foundation internship.',
      related: ['html5', 'css3', 'responsive-ui', 'firebase', 'git'],
      projects: ['adaptiq', 'techmanthan', 'quizmaster', 'cyberoptimus'],
      aliases: ['javascript', 'js', 'es6'],
    },
    {
      id: 'sql',
      name: 'SQL',
      shortLabel: 'SQL',
      category: 'programming',
      x: 355,
      y: 455,
      purpose: 'Declarative query language for defining schemas, filtering records, and managing relational databases.',
      usage: 'Applied for structured data management in CyberOptimus alongside relational database design coursework.',
      related: ['sqlite', 'python', 'flask', 'web-security'],
      projects: ['cyberoptimus'],
      aliases: ['sql', 'relational'],
    },
    {
      id: 'html5',
      name: 'HTML5',
      shortLabel: 'HTML5',
      category: 'frontend',
      x: 705,
      y: 345,
      purpose: 'Semantic markup language defining accessible landmarks, forms, dialogs, and structured web content.',
      usage: 'Used across AdaptIQ, Tech Manthan 6.0, Quiz Master, CyberOptimus, InAmigos Foundation internship tasks, and this portfolio.',
      related: ['css3', 'javascript', 'responsive-ui', 'firebase'],
      projects: ['adaptiq', 'techmanthan', 'quizmaster', 'cyberoptimus'],
      aliases: ['html', 'html5'],
    },
    {
      id: 'css3',
      name: 'CSS3',
      shortLabel: 'CSS3',
      category: 'frontend',
      x: 645,
      y: 455,
      purpose: 'Styling language for responsive Grid/Flexbox layouts, design tokens, multi-theme styling, and animations.',
      usage: 'Applied for responsive layouts, animations, and dark/light theme systems across AdaptIQ, Tech Manthan 6.0, Quiz Master, CyberOptimus, and InAmigos Foundation work.',
      related: ['html5', 'javascript', 'responsive-ui'],
      projects: ['adaptiq', 'techmanthan', 'quizmaster', 'cyberoptimus'],
      aliases: ['css', 'css3'],
    },
    {
      id: 'responsive-ui',
      name: 'Responsive UI',
      shortLabel: 'Responsive UI',
      category: 'frontend',
      x: 805,
      y: 150,
      purpose: 'Cross-device interface engineering ensuring clean usability across mobile, tablet, and desktop screens.',
      usage: 'Tested and refined adaptive web layouts for Tech Manthan 6.0, AdaptIQ, and responsive interface deliverables during the InAmigos Foundation internship.',
      related: ['html5', 'css3', 'javascript'],
      projects: ['adaptiq', 'techmanthan', 'quizmaster'],
      aliases: ['responsive', 'responsive ui', 'ui'],
    },
    {
      id: 'flask',
      name: 'Flask',
      shortLabel: 'Flask',
      category: 'backend',
      x: 500,
      y: 95,
      purpose: 'Lightweight Python web framework for routing, request handling, and server-side backend APIs/views.',
      usage: 'Listed on his resume under Web Development and used as the Python backend framework in CyberOptimus.',
      related: ['python', 'sqlite', 'sql', 'web-security'],
      projects: ['cyberoptimus'],
      aliases: ['flask'],
    },
    {
      id: 'sqlite',
      name: 'SQLite',
      shortLabel: 'SQLite',
      category: 'databases',
      x: 165,
      y: 520,
      purpose: 'Embedded, file-based relational SQL database engine suited for self-contained backend applications.',
      usage: 'Listed on his resume under Databases and used alongside Python and Flask for structured storage in CyberOptimus.',
      related: ['sql', 'python', 'flask'],
      projects: ['cyberoptimus'],
      aliases: ['sqlite'],
    },
    {
      id: 'firebase',
      name: 'Firebase',
      shortLabel: 'Firebase',
      category: 'databases',
      x: 865,
      y: 355,
      purpose: 'Cloud application platform supporting web hosting, project configuration, and application data workflows.',
      usage: 'Led Firebase setup and hosting workflows collaboratively in AdaptIQ, and listed for Tech Manthan 6.0 and Databases on his resume.',
      related: ['javascript', 'html5', 'github'],
      projects: ['adaptiq', 'techmanthan'],
      aliases: ['firebase', 'firebase setup', 'firebase hosting'],
    },
    {
      id: 'git',
      name: 'Git',
      shortLabel: 'Git',
      category: 'tools',
      x: 795,
      y: 555,
      purpose: 'Distributed version control system for tracking code changes, branching, and team collaboration.',
      usage: 'Listed under Tools on Vishwas J’s resume and used to manage source history across personal and collaborative projects.',
      related: ['github', 'vscode', 'java'],
      projects: ['adaptiq', 'techmanthan', 'quizmaster'],
      aliases: ['git', 'version control'],
    },
    {
      id: 'github',
      name: 'GitHub',
      shortLabel: 'GitHub',
      category: 'tools',
      x: 615,
      y: 595,
      purpose: 'Cloud repository hosting and collaboration platform supporting Git workflows and static Pages deployment.',
      usage: 'Hosts repositories and live GitHub Pages deployments for AdaptIQ, Tech Manthan 6.0, Quiz Master, and this portfolio.',
      related: ['git', 'firebase', 'vscode'],
      projects: ['adaptiq', 'techmanthan', 'quizmaster'],
      aliases: ['github'],
    },
    {
      id: 'vscode',
      name: 'VS Code',
      shortLabel: 'VS Code',
      category: 'tools',
      x: 385,
      y: 595,
      purpose: 'Lightweight, extensible source code editor used for web development, Python coding, and debugging.',
      usage: 'Listed under Tools on Vishwas J’s downloadable resume as his daily editor across portfolio and project builds.',
      related: ['git', 'python', 'javascript', 'html5'],
      projects: [],
      aliases: ['vscode', 'vs code', 'visual studio code'],
    },
    {
      id: 'web-security',
      name: 'Web Security',
      shortLabel: 'Web Security',
      category: 'other',
      x: 295,
      y: 345,
      purpose: 'Security practices covering HTTPS evaluation, phishing indicator checks, password safety, and file inspection.',
      usage: 'Applied in CyberOptimus to evaluate website security, identify phishing indicators, check password strength, and inspect files.',
      related: ['python', 'flask', 'sql', 'sqlite'],
      projects: ['cyberoptimus'],
      aliases: ['web security', 'security', 'cybersecurity', 'phishing'],
    },
  ];

  const SKILL_MAP = new Map(SKILLS.map((s) => [s.id, s]));

  // Build unique undirected peer connections from SKILL.related
  const PEER_EDGES = [];
  const edgeSeen = new Set();
  SKILLS.forEach((s) => {
    s.related.forEach((targetId) => {
      if (!SKILL_MAP.has(targetId)) return;
      const key = [s.id, targetId].sort().join('::');
      if (!edgeSeen.has(key)) {
        edgeSeen.add(key);
        PEER_EDGES.push([s.id, targetId]);
      }
    });
  });

  function createSvgFromMarkup(markup) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(markup, 'image/svg+xml');
    const svg = doc.documentElement;
    if (!svg || svg.nodeName.toLowerCase() !== 'svg') return document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    return document.importNode(svg, true);
  }

  function initSkillUniverse() {
    const section = document.getElementById('skills');
    const compactGrid = document.getElementById('ts-skills-grid');
    const exploreBtn = document.getElementById('su-explore-universe-btn');
    const popEl = document.getElementById('ts-skill-popover');
    const popLogo = document.getElementById('ts-pop-logo');
    const popCat = document.getElementById('ts-pop-cat');
    const popName = document.getElementById('ts-pop-name');
    const popClose = document.getElementById('ts-pop-close');
    const popPurpose = document.getElementById('ts-pop-purpose');
    const popUsage = document.getElementById('ts-pop-usage');
    const popRelatedWrap = document.getElementById('ts-pop-related-wrap');
    const popRelated = document.getElementById('ts-pop-related');
    const popProjects = document.getElementById('ts-pop-projects');
    const popUniverseBtn = document.getElementById('ts-pop-universe-btn');

    const universeDialog = document.getElementById('su-universe-dialog');
    const shell = document.getElementById('skill-universe-shell');
    if (!section || !compactGrid || !universeDialog || !shell) return;

    const tabUniverse = document.getElementById('su-tab-universe');
    const tabClassic = document.getElementById('su-tab-classic');
    const panelUniverse = document.getElementById('su-panel-universe');
    const panelClassic = document.getElementById('su-panel-classic');
    const toolbar = document.getElementById('su-canvas-toolbar');

    const searchInput = document.getElementById('su-search-input');
    const searchClear = document.getElementById('su-search-clear');
    const countPill = document.getElementById('su-count-pill');
    const catButtons = Array.from(document.querySelectorAll('.su-cat-btn'));

    const zoomOutBtn = document.getElementById('su-zoom-out');
    const zoomInBtn = document.getElementById('su-zoom-in');
    const zoomReadout = document.getElementById('su-zoom-readout');
    const resetViewBtn = document.getElementById('su-reset-view');
    const motionToggleBtn = document.getElementById('su-motion-toggle');
    const fullscreenBtn = document.getElementById('su-fullscreen-btn');
    const fsExitBtn = document.getElementById('su-fs-exit-btn');
    const mobileClassicBtn = document.getElementById('su-mobile-classic-btn');
    const clearFiltersBtn = document.getElementById('su-clear-filters-btn');
    const liveStatusEl = document.getElementById('su-live-status');

    const stageEl = document.getElementById('su-stage');
    const viewportEl = document.getElementById('su-viewport');
    const edgesGroup = document.getElementById('su-edges');
    const nodesLayer = document.getElementById('su-nodes-layer');
    const tooltipEl = document.getElementById('su-tooltip');
    const tooltipTitle = document.getElementById('su-tooltip-title');
    const tooltipMeta = document.getElementById('su-tooltip-meta');
    const emptyStateEl = document.getElementById('su-empty-state');

    const infoLogo = document.getElementById('su-info-logo');
    const infoCategory = document.getElementById('su-info-category');
    const infoName = document.getElementById('su-info-name');
    const infoPurpose = document.getElementById('su-info-purpose');
    const infoUsage = document.getElementById('su-info-usage');
    const infoRelated = document.getElementById('su-info-related');
    const infoProjects = document.getElementById('su-info-projects');

    const classicWrap = document.getElementById('su-classic-wrap');
    const classicEmpty = document.getElementById('su-classic-empty');

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointerQuery = window.matchMedia('(hover: none), (pointer: coarse)');

    const state = {
      view: 'universe', // 'universe' | 'classic'
      category: 'all',
      search: '',
      selectedId: 'python',
      hoveredId: null,
      userPaused: reducedMotionQuery.matches,
      inViewport: true,
      modalOpen: false,
      universeMounted: false,
      isFullscreen: false,
      isCssFullscreen: false,
      fitScale: 0.72,
      scale: 0.72,
      tx: 0,
      ty: 0,
      positions: new Map(SKILLS.map((s) => [s.id, { x: s.x, y: s.y }])),
    };

    const nodeEls = new Map();
    const coreLineEls = new Map();
    const peerEdgeEls = [];
    const pulseEls = [];
    const classicCardEls = new Map();
    const classicGroupEls = new Map();
    const compactChipEls = new Map();

    // Compact Popover State
    let activePopSkillId = null;
    let isPopPinned = false;
    let popHideTimer = null;
    let activeAnchorBtn = null;

    function announce(msg) {
      if (!liveStatusEl) return;
      liveStatusEl.textContent = '';
      window.requestAnimationFrame(() => {
        liveStatusEl.textContent = msg;
      });
    }

    function isGlobalAnimationsDisabled() {
      return reducedMotionQuery.matches || document.documentElement.getAttribute('data-animations') === 'off';
    }

    function syncMotionState() {
      const paused =
        !state.modalOpen ||
        state.userPaused ||
        !state.inViewport ||
        document.hidden ||
        isGlobalAnimationsDisabled();
      if (stageEl) stageEl.classList.toggle('is-paused', paused);

      if (motionToggleBtn) {
        const icon = motionToggleBtn.querySelector('i');
        const label = motionToggleBtn.querySelector('.su-tool-btn-label');
        if (state.userPaused) {
          if (icon) icon.className = 'fa-solid fa-play';
          if (label) label.textContent = 'Resume';
          motionToggleBtn.setAttribute('aria-label', 'Resume universe animations');
          motionToggleBtn.title = 'Resume universe animations';
        } else {
          if (icon) icon.className = 'fa-solid fa-pause';
          if (label) label.textContent = 'Pause';
          motionToggleBtn.setAttribute('aria-label', 'Pause universe animations');
          motionToggleBtn.title = 'Pause universe animations';
        }
      }
    }

    function computeFitTransform() {
      if (!stageEl) return { scale: 0.72, tx: 0, ty: 0 };
      const rect = stageEl.getBoundingClientRect();
      const w = Math.max(260, rect.width || 720);
      const h = Math.max(260, rect.height || 520);
      const fitScale = Math.min(w / WORLD_W, h / WORLD_H) * 0.94;
      const clampedFit = Math.max(0.3, Math.min(1.35, fitScale));
      return {
        scale: clampedFit,
        tx: (w - WORLD_W * clampedFit) / 2,
        ty: (h - WORLD_H * clampedFit) / 2,
      };
    }

    function applyTransform() {
      if (!viewportEl) return;
      viewportEl.style.transform = `translate3d(${state.tx.toFixed(2)}px, ${state.ty.toFixed(2)}px, 0) scale(${state.scale.toFixed(4)})`;
      if (zoomReadout) {
        const pct = Math.round((state.scale / Math.max(0.1, state.fitScale)) * 100);
        zoomReadout.textContent = `${pct}%`;
      }
      if (zoomOutBtn) {
        const atMin = state.scale <= state.fitScale * 0.68;
        zoomOutBtn.setAttribute('aria-disabled', String(atMin));
      }
      if (zoomInBtn) {
        const atMax = state.scale >= state.fitScale * 2.38;
        zoomInBtn.setAttribute('aria-disabled', String(atMax));
      }
      if (state.hoveredId && !tooltipEl?.hidden) {
        positionTooltip(state.hoveredId);
      }
    }

    function fitStageToView({ preserveZoomRatio = false } = {}) {
      const prevFit = state.fitScale || 0.72;
      const ratio = preserveZoomRatio ? state.scale / prevFit : 1;
      const fit = computeFitTransform();
      state.fitScale = fit.scale;
      if (!preserveZoomRatio || Math.abs(ratio - 1) < 0.05) {
        state.scale = fit.scale;
        state.tx = fit.tx;
        state.ty = fit.ty;
      } else {
        state.scale = Math.max(fit.scale * 0.65, Math.min(fit.scale * 2.4, fit.scale * ratio));
        const rect = stageEl.getBoundingClientRect();
        state.tx = (rect.width - WORLD_W * state.scale) / 2;
        state.ty = (rect.height - WORLD_H * state.scale) / 2;
      }
      applyTransform();
    }

    function zoomAt(multiplier, clientX = null, clientY = null) {
      if (!stageEl) return;
      const rect = stageEl.getBoundingClientRect();
      const px = clientX === null ? rect.width / 2 : clientX - rect.left;
      const py = clientY === null ? rect.height / 2 : clientY - rect.top;

      const minScale = state.fitScale * 0.65;
      const maxScale = state.fitScale * 2.4;
      const nextScale = Math.max(minScale, Math.min(maxScale, state.scale * multiplier));
      if (Math.abs(nextScale - state.scale) < 0.0005) return;

      const wx = (px - state.tx) / state.scale;
      const wy = (py - state.ty) / state.scale;
      state.scale = nextScale;
      state.tx = px - wx * nextScale;
      state.ty = py - wy * nextScale;
      applyTransform();
    }

    function skillMatchesFilter(skill) {
      const catMatch = state.category === 'all' || skill.category === state.category;
      if (!catMatch) return false;
      const q = state.search.trim().toLowerCase();
      if (!q) return true;
      const haystack = [
        skill.name,
        CATEGORY_LABELS[skill.category] || '',
        skill.purpose,
        skill.usage,
        ...(skill.aliases || []),
        ...skill.projects.map((pid) => PROJECTS[pid]?.title || ''),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    }

    function buildCurvePath(x1, y1, x2, y2, bend = 0.08) {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const mx = (x1 + x2) / 2 - dy * bend;
      const my = (y1 + y2) / 2 + dx * bend;
      return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    }

    function updateEdgesGeometry() {
      coreLineEls.forEach((line, id) => {
        const pos = state.positions.get(id);
        if (!pos) return;
        line.setAttribute('x1', CORE_X);
        line.setAttribute('y1', CORE_Y);
        line.setAttribute('x2', pos.x.toFixed(1));
        line.setAttribute('y2', pos.y.toFixed(1));
      });

      peerEdgeEls.forEach((entry) => {
        const a = state.positions.get(entry.a);
        const b = state.positions.get(entry.b);
        if (!a || !b) return;
        entry.el.setAttribute('d', buildCurvePath(a.x, a.y, b.x, b.y, 0.07));
      });

      updateEdgeHighlights();
    }

    function updateEdgeHighlights() {
      const activeId = state.hoveredId || state.selectedId;
      const activeSkill = activeId ? SKILL_MAP.get(activeId) : null;
      const visibleSet = new Set(SKILLS.filter(skillMatchesFilter).map((s) => s.id));

      // Clear previous dynamic energy pulse overlays
      pulseEls.forEach((el) => el.remove());
      pulseEls.length = 0;

      coreLineEls.forEach((line, id) => {
        const isVisible = visibleSet.has(id);
        const isActive = activeId === id && isVisible;
        const isNeighbor = activeSkill ? activeSkill.related.includes(id) && isVisible : false;
        line.classList.toggle('is-highlighted', isActive);
        line.classList.toggle('is-dimmed', !isVisible || (Boolean(activeId) && !isActive && !isNeighbor));
        if (isActive && edgesGroup) {
          const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          p.setAttribute('class', 'su-edge-pulse');
          const pos = state.positions.get(id);
          if (pos) {
            p.setAttribute('d', `M ${CORE_X} ${CORE_Y} L ${pos.x.toFixed(1)} ${pos.y.toFixed(1)}`);
            edgesGroup.appendChild(p);
            pulseEls.push(p);
          }
        }
      });

      peerEdgeEls.forEach((entry) => {
        const bothVisible = visibleSet.has(entry.a) && visibleSet.has(entry.b);
        const touchesActive = activeId && (entry.a === activeId || entry.b === activeId) && bothVisible;
        entry.el.classList.toggle('is-highlighted', Boolean(touchesActive));
        entry.el.classList.toggle('is-dimmed', !bothVisible || (Boolean(activeId) && !touchesActive));
        if (touchesActive && edgesGroup) {
          const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          p.setAttribute('class', 'su-edge-pulse');
          p.setAttribute('d', entry.el.getAttribute('d') || '');
          edgesGroup.appendChild(p);
          pulseEls.push(p);
        }
      });

      nodeEls.forEach((el, id) => {
        const isVisible = visibleSet.has(id);
        const isSelected = state.selectedId === id;
        const isHovered = state.hoveredId === id;
        const isNeighbor = activeSkill ? activeSkill.related.includes(id) : false;
        const focusFilterDim = Boolean(activeId) && id !== activeId && !isNeighbor;

        el.classList.toggle('is-selected', isSelected);
        el.classList.toggle('is-hovered', isHovered);
        el.classList.toggle('is-neighbor', Boolean(activeId) && isNeighbor && isVisible);
        el.classList.toggle('is-filtered-out', !isVisible);
        el.classList.toggle('is-dimmed', isVisible && focusFilterDim);
        el.setAttribute('aria-pressed', String(isSelected));
      });
    }

    function openPortfolioProject(projectId) {
      const btn = document.querySelector(`.project-details-btn[data-project-id="${CSS.escape(projectId)}"]`);
      const afterExit = () => {
        if (btn) {
          btn.click();
          return;
        }
        const card = document.querySelector(`[data-project-card="${CSS.escape(projectId)}"]`);
        if (card) {
          card.scrollIntoView({ behavior: isGlobalAnimationsDisabled() ? 'auto' : 'smooth', block: 'center' });
        }
      };

      if (state.isFullscreen) {
        exitFullscreen().then(() => {
          window.setTimeout(afterExit, 60);
        });
      } else {
        afterExit();
      }
    }

    function renderInfoPanel(skillId) {
      const skill = SKILL_MAP.get(skillId) || SKILLS[0];
      if (!skill) return;

      if (infoLogo) {
        infoLogo.replaceChildren(createSvgFromMarkup(SKILL_LOGOS[skill.id] || ''));
      }
      if (infoCategory) infoCategory.textContent = CATEGORY_LABELS[skill.category] || skill.category;
      if (infoName) infoName.textContent = skill.name;
      if (infoPurpose) infoPurpose.textContent = skill.purpose;
      if (infoUsage) infoUsage.textContent = skill.usage;

      if (infoRelated) {
        infoRelated.replaceChildren();
        skill.related.forEach((relId) => {
          const rel = SKILL_MAP.get(relId);
          if (!rel) return;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'su-related-pill';
          btn.textContent = rel.name;
          btn.addEventListener('click', () => {
            if (!skillMatchesFilter(rel)) {
              setCategoryFilter('all', { scroll: false });
              setSearchQuery('');
            }
            selectSkill(rel.id);
          });
          infoRelated.appendChild(btn);
        });
      }

      if (infoProjects) {
        infoProjects.replaceChildren();
        if (skill.projects.length === 0) {
          const note = document.createElement('p');
          note.className = 'su-projects-note';
          note.textContent =
            skill.id === 'java'
              ? 'Listed on Vishwas J’s resume under Programming for academic coursework (no standalone featured project linked).'
              : 'Listed on Vishwas J’s resume under Tools and used across his software and web development workflow.';
          infoProjects.appendChild(note);
        } else {
          skill.projects.forEach((pid) => {
            const proj = PROJECTS[pid];
            if (!proj) return;
            const row = document.createElement('div');
            row.className = 'su-project-item';

            const meta = document.createElement('div');
            meta.className = 'su-project-item-meta';
            const title = document.createElement('span');
            title.className = 'su-project-item-title';
            title.textContent = proj.title;
            const cat = document.createElement('span');
            cat.className = 'su-project-item-cat';
            cat.textContent = proj.category;
            meta.append(title, cat);

            const viewBtn = document.createElement('button');
            viewBtn.type = 'button';
            viewBtn.className = 'btn btn-secondary btn-sm su-project-view-btn';
            viewBtn.textContent = 'View Project';
            viewBtn.setAttribute('aria-label', `View ${proj.title} project details`);
            viewBtn.addEventListener('click', () => openPortfolioProject(proj.id));

            row.append(meta, viewBtn);
            infoProjects.appendChild(row);
          });
        }
      }
    }

    function positionTooltip(skillId) {
      if (!tooltipEl || !stageEl) return;
      const pos = state.positions.get(skillId);
      const skill = SKILL_MAP.get(skillId);
      if (!pos || !skill) return;

      const stageRect = stageEl.getBoundingClientRect();
      const sx = state.tx + pos.x * state.scale;
      const sy = state.ty + pos.y * state.scale;

      if (tooltipTitle) tooltipTitle.textContent = skill.name;
      if (tooltipMeta) {
        const projCount = skill.projects.length;
        const projLabel = projCount === 0 ? 'Core Stack' : `${projCount} ${projCount === 1 ? 'Project' : 'Projects'}`;
        tooltipMeta.textContent = `${CATEGORY_LABELS[skill.category]} · ${projLabel}`;
      }

      tooltipEl.hidden = false;
      const clampedX = Math.max(115, Math.min(stageRect.width - 115, sx));
      const placeBelow = sy < 95;
      tooltipEl.style.left = `${clampedX.toFixed(1)}px`;
      tooltipEl.style.top = `${(placeBelow ? sy + 46 * state.scale : sy - 42 * state.scale).toFixed(1)}px`;
      tooltipEl.style.transform = placeBelow ? 'translate(-50%, 0)' : 'translate(-50%, -100%)';
    }

    function hideTooltip() {
      if (tooltipEl) tooltipEl.hidden = true;
    }

    function selectSkill(skillId, { announceChange = true } = {}) {
      const skill = SKILL_MAP.get(skillId);
      if (!skill) return;
      state.selectedId = skillId;
      renderInfoPanel(skillId);
      updateEdgeHighlights();
      if (announceChange) {
        announce(`${skill.name} selected. ${CATEGORY_LABELS[skill.category]}.`);
      }
    }

    function refreshVisibility() {
      const matching = SKILLS.filter(skillMatchesFilter);
      const count = matching.length;

      if (countPill) {
        countPill.textContent = `${count} ${count === 1 ? 'Technology' : 'Technologies'}`;
      }
      if (emptyStateEl) emptyStateEl.hidden = count > 0;
      if (classicEmpty) classicEmpty.hidden = count > 0;

      // Update Classic View visibility
      const visibleIds = new Set(matching.map((s) => s.id));
      classicCardEls.forEach((card, id) => {
        card.hidden = !visibleIds.has(id);
      });
      classicGroupEls.forEach((group, catId) => {
        const hasVisible = SKILLS.some((s) => s.category === catId && visibleIds.has(s.id));
        group.hidden = !hasVisible;
      });

      // Ensure selected node stays valid within current visible filter
      if (count > 0 && !visibleIds.has(state.selectedId)) {
        selectSkill(matching[0].id, { announceChange: false });
      } else {
        updateEdgeHighlights();
      }
    }

    function setCategoryFilter(categoryId, { scroll = false } = {}) {
      const valid = CATEGORIES.some((c) => c.id === categoryId) ? categoryId : 'all';
      state.category = valid;
      catButtons.forEach((btn) => {
        const isCurrent = (btn.dataset.suCategory || 'all') === valid;
        btn.setAttribute('aria-pressed', String(isCurrent));
        if (isCurrent) {
          btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
      });
      refreshVisibility();
      announce(`Filtered skills to ${CATEGORY_LABELS[valid] || 'All Stack'}.`);
      if (scroll) {
        section.scrollIntoView({ behavior: isGlobalAnimationsDisabled() ? 'auto' : 'smooth' });
      }
    }

    function setSearchQuery(value) {
      state.search = String(value || '');
      if (searchInput && searchInput.value !== state.search) {
        searchInput.value = state.search;
      }
      if (searchClear) {
        searchClear.hidden = state.search.trim().length === 0;
      }
      refreshVisibility();
    }

    function setViewMode(mode, { moveFocus = false } = {}) {
      const nextMode = mode === 'classic' ? 'classic' : 'universe';
      state.view = nextMode;
      const isUni = nextMode === 'universe';

      if (tabUniverse) {
        tabUniverse.setAttribute('aria-selected', String(isUni));
        tabUniverse.tabIndex = isUni ? 0 : -1;
      }
      if (tabClassic) {
        tabClassic.setAttribute('aria-selected', String(!isUni));
        tabClassic.tabIndex = !isUni ? 0 : -1;
      }
      if (panelUniverse) panelUniverse.hidden = !isUni;
      if (panelClassic) panelClassic.hidden = isUni;
      if (toolbar) toolbar.hidden = !isUni;

      if (isUni) {
        window.requestAnimationFrame(() => fitStageToView({ preserveZoomRatio: true }));
      } else if (state.isFullscreen) {
        exitFullscreen();
      }

      if (moveFocus) {
        const activeTab = isUni ? tabUniverse : tabClassic;
        activeTab?.focus();
      }
      announce(`Switched to ${isUni ? 'Universe View' : 'Classic View'}.`);
    }

    function syncFullscreenUI() {
      const active = state.isFullscreen;
      shell.classList.toggle('is-fullscreen', active);
      shell.classList.toggle('is-css-fullscreen', state.isCssFullscreen);
      if (fullscreenBtn) {
        fullscreenBtn.setAttribute('aria-expanded', String(active));
        const icon = fullscreenBtn.querySelector('i');
        const label = fullscreenBtn.querySelector('.su-tool-btn-label');
        if (icon) icon.className = active ? 'fa-solid fa-compress' : 'fa-solid fa-expand';
        if (label) label.textContent = active ? 'Exit' : 'Fullscreen';
        fullscreenBtn.title = active ? 'Exit fullscreen mode' : 'Enter fullscreen exploration mode';
      }
      if (fsExitBtn) {
        fsExitBtn.hidden = !active;
      }
      window.requestAnimationFrame(() => fitStageToView());
    }

    async function enterFullscreen() {
      if (state.isFullscreen) return;
      if (state.view !== 'universe') setViewMode('universe');

      let usedNative = false;
      if (typeof shell.requestFullscreen === 'function') {
        try {
          await shell.requestFullscreen();
          usedNative = document.fullscreenElement === shell;
        } catch {
          usedNative = false;
        }
      }
      state.isFullscreen = true;
      state.isCssFullscreen = !usedNative;
      if (state.isCssFullscreen) {
        document.body.style.overflow = 'hidden';
      }
      syncFullscreenUI();
      announce('Entered fullscreen Skill Universe view. Press Escape or use Exit Fullscreen to close.');
    }

    async function exitFullscreen() {
      if (!state.isFullscreen) return;
      if (document.fullscreenElement === shell && typeof document.exitFullscreen === 'function') {
        try {
          await document.exitFullscreen();
        } catch {
          // Ignore exit errors
        }
      }
      if (state.isCssFullscreen) {
        document.body.style.overflow = '';
      }
      state.isFullscreen = false;
      state.isCssFullscreen = false;
      syncFullscreenUI();
      fullscreenBtn?.focus({ preventScroll: true });
      announce('Exited fullscreen Skill Universe view.');
    }

    function resetUniverse() {
      SKILLS.forEach((s) => {
        state.positions.set(s.id, { x: s.x, y: s.y });
        const el = nodeEls.get(s.id);
        if (el) {
          el.style.left = `${s.x}px`;
          el.style.top = `${s.y}px`;
        }
      });
      updateEdgesGeometry();
      fitStageToView({ preserveZoomRatio: false });
      announce('Reset Skill Universe layout and zoom.');
    }

    /* ------------------------------------------------------------------------
       Build Universe SVG Edges, Core & Tech Nodes, and Classic View Cards
       ------------------------------------------------------------------------ */
    function renderInitialDOM() {
      if (!edgesGroup || !nodesLayer || !classicWrap) return;
      edgesGroup.replaceChildren();
      nodesLayer.replaceChildren();
      classicWrap.replaceChildren();

      // 1. Core-to-node spokes
      SKILLS.forEach((s) => {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('class', 'su-edge-line su-edge-line--core');
        line.setAttribute('x1', CORE_X);
        line.setAttribute('y1', CORE_Y);
        line.setAttribute('x2', s.x);
        line.setAttribute('y2', s.y);
        edgesGroup.appendChild(line);
        coreLineEls.set(s.id, line);
      });

      // 2. Peer-to-peer constellation edges
      PEER_EDGES.forEach(([aId, bId]) => {
        const a = SKILL_MAP.get(aId);
        const b = SKILL_MAP.get(bId);
        if (!a || !b) return;
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('class', 'su-edge-line su-edge-line--peer');
        path.setAttribute('d', buildCurvePath(a.x, a.y, b.x, b.y, 0.07));
        edgesGroup.appendChild(path);
        peerEdgeEls.push({ a: aId, b: bId, el: path });
      });

      // 3. Central Developer Core
      const coreBtn = document.createElement('button');
      coreBtn.type = 'button';
      coreBtn.className = 'su-core-node';
      coreBtn.setAttribute('aria-label', 'Vishwas J developer core. Click to reset universe view.');
      const mono = document.createElement('span');
      mono.className = 'su-core-monogram';
      mono.textContent = 'VJ';
      const cname = document.createElement('span');
      cname.className = 'su-core-name';
      cname.textContent = 'Vishwas J';
      const csub = document.createElement('span');
      csub.className = 'su-core-sub';
      csub.textContent = 'Core Hub';
      coreBtn.append(mono, cname, csub);
      coreBtn.addEventListener('click', () => {
        fitStageToView();
        announce('Centered on Vishwas J Core Hub.');
      });
      nodesLayer.appendChild(coreBtn);

      // 4. Draggable Technology Nodes
      SKILLS.forEach((s) => {
        const nodeBtn = document.createElement('button');
        nodeBtn.type = 'button';
        nodeBtn.className = 'su-tech-node';
        nodeBtn.dataset.skillId = s.id;
        nodeBtn.dataset.category = s.category;
        nodeBtn.style.left = `${s.x}px`;
        nodeBtn.style.top = `${s.y}px`;
        nodeBtn.setAttribute('aria-pressed', String(s.id === state.selectedId));
        nodeBtn.setAttribute(
          'aria-label',
          `${s.name}, ${CATEGORY_LABELS[s.category]}. Press to inspect or drag to reposition.`
        );

        const badge = document.createElement('span');
        badge.className = 'su-tech-badge';
        const svgLogo = createSvgFromMarkup(SKILL_LOGOS[s.id] || '');
        svgLogo.setAttribute('class', 'su-tech-logo');
        badge.appendChild(svgLogo);

        const label = document.createElement('span');
        label.className = 'su-tech-label';
        label.textContent = s.shortLabel;

        nodeBtn.append(badge, label);

        // Node Dragging + Native Click Selection
        let dragActive = false;
        let hasMoved = false;
        let suppressNextClick = false;
        let pointerId = null;
        let startX = 0;
        let startY = 0;
        let originNodeX = s.x;
        let originNodeY = s.y;

        nodeBtn.addEventListener('pointerdown', (e) => {
          if (e.button !== 0 && e.pointerType === 'mouse') return;
          e.stopPropagation();
          dragActive = true;
          hasMoved = false;
          suppressNextClick = false;
          pointerId = e.pointerId;
          startX = e.clientX;
          startY = e.clientY;
          const curr = state.positions.get(s.id) || { x: s.x, y: s.y };
          originNodeX = curr.x;
          originNodeY = curr.y;
          try {
            nodeBtn.setPointerCapture(pointerId);
          } catch {}
        });

        nodeBtn.addEventListener('pointermove', (e) => {
          if (!dragActive || e.pointerId !== pointerId) return;
          const dx = e.clientX - startX;
          const dy = e.clientY - startY;
          if (!hasMoved && Math.hypot(dx, dy) > 5) {
            hasMoved = true;
            suppressNextClick = true;
            nodeBtn.classList.add('is-dragging');
            hideTooltip();
          }
          if (hasMoved) {
            const nextX = Math.max(58, Math.min(WORLD_W - 58, originNodeX + dx / state.scale));
            const nextY = Math.max(52, Math.min(WORLD_H - 52, originNodeY + dy / state.scale));
            state.positions.set(s.id, { x: nextX, y: nextY });
            nodeBtn.style.left = `${nextX.toFixed(1)}px`;
            nodeBtn.style.top = `${nextY.toFixed(1)}px`;
            updateEdgesGeometry();
          }
        });

        const endDrag = (e) => {
          if (!dragActive || (pointerId !== null && e.pointerId !== pointerId)) return;
          dragActive = false;
          nodeBtn.classList.remove('is-dragging');
          try {
            nodeBtn.releasePointerCapture(pointerId);
          } catch {}
          if (hasMoved) {
            announce(`Moved ${s.name} node.`);
          }
          hasMoved = false;
          pointerId = null;
        };

        nodeBtn.addEventListener('pointerup', endDrag);
        nodeBtn.addEventListener('pointercancel', endDrag);

        nodeBtn.addEventListener('click', () => {
          if (suppressNextClick) {
            suppressNextClick = false;
            return;
          }
          selectSkill(s.id);
        });

        nodeBtn.addEventListener('pointerenter', (e) => {
          if (e.pointerType === 'touch' || dragActive) return;
          state.hoveredId = s.id;
          updateEdgeHighlights();
          positionTooltip(s.id);
        });

        nodeBtn.addEventListener('pointerleave', () => {
          if (state.hoveredId === s.id) {
            state.hoveredId = null;
            updateEdgeHighlights();
          }
          hideTooltip();
        });

        nodeBtn.addEventListener('focus', () => {
          state.hoveredId = s.id;
          updateEdgeHighlights();
          positionTooltip(s.id);
        });

        nodeBtn.addEventListener('blur', () => {
          if (state.hoveredId === s.id) {
            state.hoveredId = null;
            updateEdgeHighlights();
          }
          hideTooltip();
        });

        nodesLayer.appendChild(nodeBtn);
        nodeEls.set(s.id, nodeBtn);
      });

      // 5. Classic Categorized View (also exposes .skill-node[data-skill-name] for Recruiter Mode!)
      CATEGORIES.filter((c) => c.id !== 'all').forEach((cat) => {
        const catSkills = SKILLS.filter((s) => s.category === cat.id);
        if (catSkills.length === 0) return;

        const group = document.createElement('section');
        group.className = 'su-classic-group';
        group.setAttribute('aria-label', cat.label);

        const head = document.createElement('div');
        head.className = 'su-classic-group-head';
        const h3 = document.createElement('h3');
        h3.className = 'su-classic-group-title';
        h3.textContent = `${cat.label} (${catSkills.length})`;
        head.appendChild(h3);

        const grid = document.createElement('div');
        grid.className = 'su-classic-grid';

        catSkills.forEach((s) => {
          const card = document.createElement('article');
          card.className = 'su-classic-card skill-node';
          card.dataset.skillName = s.name;
          card.dataset.category = s.category;

          const top = document.createElement('div');
          top.className = 'su-classic-card-top';
          const ico = document.createElement('span');
          ico.className = 'su-classic-icon';
          ico.setAttribute('aria-hidden', 'true');
          ico.appendChild(createSvgFromMarkup(SKILL_LOGOS[s.id] || ''));

          const meta = document.createElement('div');
          const nameEl = document.createElement('h4');
          nameEl.className = 'su-classic-name';
          nameEl.textContent = s.name;
          const catEl = document.createElement('span');
          catEl.className = 'su-classic-cat';
          catEl.textContent = cat.label;
          meta.append(nameEl, catEl);
          top.append(ico, meta);

          const desc = document.createElement('p');
          desc.className = 'su-classic-desc';
          desc.textContent = s.usage;

          const footer = document.createElement('div');
          footer.className = 'su-classic-footer';

          const projs = document.createElement('div');
          projs.className = 'su-classic-projs';
          if (s.projects.length > 0) {
            s.projects.forEach((pid) => {
              const p = PROJECTS[pid];
              if (!p) return;
              const pBtn = document.createElement('button');
              pBtn.type = 'button';
              pBtn.className = 'su-classic-proj-btn';
              pBtn.textContent = p.title;
              pBtn.setAttribute('aria-label', `View ${p.title} project details`);
              pBtn.addEventListener('click', () => openPortfolioProject(p.id));
              projs.appendChild(pBtn);
            });
          } else {
            const cw = document.createElement('span');
            cw.className = 'su-classic-cat';
            cw.textContent = 'Resume & Workflow Stack';
            projs.appendChild(cw);
          }

          const inspectBtn = document.createElement('button');
          inspectBtn.type = 'button';
          inspectBtn.className = 'su-classic-inspect-btn';
          inspectBtn.textContent = 'Open in Universe';
          inspectBtn.addEventListener('click', () => {
            setViewMode('universe');
            selectSkill(s.id);
          });

          footer.append(projs, inspectBtn);
          card.append(top, desc, footer);
          grid.appendChild(card);
          classicCardEls.set(s.id, card);
        });

        group.append(head, grid);
        classicWrap.appendChild(group);
        classicGroupEls.set(cat.id, group);
      });
    }

    /* ------------------------------------------------------------------------
       Stage Panning, Pinch-to-Zoom & Keyboard / Toolbar Wiring
       ------------------------------------------------------------------------ */
    function initStageInteractions() {
      if (!stageEl) return;

      const stagePointers = new Map();
      let panOrigin = null;
      let pinchStartDist = 0;
      let pinchStartMid = null;
      let pinchStartScale = 1;

      stageEl.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button, a, input')) return;
        if (e.button !== 0 && e.pointerType === 'mouse') return;

        hideTooltip();
        stagePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        try {
          stageEl.setPointerCapture(e.pointerId);
        } catch {}

        if (stagePointers.size === 1) {
          stageEl.classList.add('is-panning');
          panOrigin = { x: e.clientX - state.tx, y: e.clientY - state.ty };
        } else if (stagePointers.size === 2) {
          stageEl.classList.remove('is-panning');
          panOrigin = null;
          const [p1, p2] = Array.from(stagePointers.values());
          pinchStartDist = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
          pinchStartMid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
          pinchStartScale = state.scale;
        }
      });

      stageEl.addEventListener('pointermove', (e) => {
        if (!stagePointers.has(e.pointerId)) return;
        stagePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (stagePointers.size === 1 && panOrigin) {
          state.tx = e.clientX - panOrigin.x;
          state.ty = e.clientY - panOrigin.y;
          applyTransform();
        } else if (stagePointers.size === 2 && pinchStartMid) {
          const [p1, p2] = Array.from(stagePointers.values());
          const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y) || 1;
          const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
          const targetScale = Math.max(
            state.fitScale * 0.65,
            Math.min(state.fitScale * 2.4, pinchStartScale * (dist / pinchStartDist))
          );

          const rect = stageEl.getBoundingClientRect();
          const prevPx = pinchStartMid.x - rect.left;
          const prevPy = pinchStartMid.y - rect.top;
          const wx = (prevPx - state.tx) / state.scale;
          const wy = (prevPy - state.ty) / state.scale;

          state.scale = targetScale;
          state.tx = mid.x - rect.left - wx * targetScale;
          state.ty = mid.y - rect.top - wy * targetScale;
          pinchStartMid = mid;
          applyTransform();
        }
      });

      const releaseStagePointer = (e) => {
        if (!stagePointers.has(e.pointerId)) return;
        stagePointers.delete(e.pointerId);
        try {
          stageEl.releasePointerCapture(e.pointerId);
        } catch {}

        if (stagePointers.size === 1) {
          const [rem] = Array.from(stagePointers.values());
          panOrigin = { x: rem.x - state.tx, y: rem.y - state.ty };
          stageEl.classList.add('is-panning');
        } else {
          panOrigin = null;
          pinchStartMid = null;
          stageEl.classList.remove('is-panning');
        }
      };

      stageEl.addEventListener('pointerup', releaseStagePointer);
      stageEl.addEventListener('pointercancel', releaseStagePointer);

      // Zoom on Ctrl/Meta+Wheel or during Fullscreen so normal page scroll is never hijacked
      stageEl.addEventListener(
        'wheel',
        (e) => {
          if (!e.ctrlKey && !e.metaKey && !state.isFullscreen) return;
          e.preventDefault();
          const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
          zoomAt(factor, e.clientX, e.clientY);
        },
        { passive: false }
      );
    }

    function wireControls() {
      // View switcher tabs (with keyboard arrow navigation per Modern Web Guidance tabs pattern)
      [tabUniverse, tabClassic].filter(Boolean).forEach((tab, idx, list) => {
        tab.addEventListener('click', () => setViewMode(tab.dataset.suView));
        tab.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault();
            const next = list[(idx + 1) % list.length];
            setViewMode(next.dataset.suView, { moveFocus: true });
          } else if (e.key === 'Home') {
            e.preventDefault();
            setViewMode(list[0].dataset.suView, { moveFocus: true });
          } else if (e.key === 'End') {
            e.preventDefault();
            setViewMode(list[list.length - 1].dataset.suView, { moveFocus: true });
          }
        });
      });

      mobileClassicBtn?.addEventListener('click', () => setViewMode('classic', { moveFocus: true }));

      catButtons.forEach((btn) => {
        btn.addEventListener('click', () => setCategoryFilter(btn.dataset.suCategory || 'all'));
      });

      searchInput?.addEventListener('input', () => setSearchQuery(searchInput.value));
      searchInput?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const firstMatch = SKILLS.find(skillMatchesFilter);
          if (firstMatch) selectSkill(firstMatch.id);
        } else if (e.key === 'Escape' && searchInput.value) {
          e.stopPropagation();
          setSearchQuery('');
        }
      });
      searchClear?.addEventListener('click', () => {
        setSearchQuery('');
        searchInput?.focus();
      });

      clearFiltersBtn?.addEventListener('click', () => {
        setCategoryFilter('all');
        setSearchQuery('');
      });

      zoomInBtn?.addEventListener('click', () => {
        if (zoomInBtn.getAttribute('aria-disabled') === 'true') return;
        zoomAt(1.22);
      });
      zoomOutBtn?.addEventListener('click', () => {
        if (zoomOutBtn.getAttribute('aria-disabled') === 'true') return;
        zoomAt(1 / 1.22);
      });
      resetViewBtn?.addEventListener('click', resetUniverse);

      motionToggleBtn?.addEventListener('click', () => {
        state.userPaused = !state.userPaused;
        syncMotionState();
        announce(state.userPaused ? 'Skill Universe animations paused.' : 'Skill Universe animations resumed.');
      });

      fullscreenBtn?.addEventListener('click', () => {
        if (state.isFullscreen) exitFullscreen();
        else enterFullscreen();
      });
      fsExitBtn?.addEventListener('click', exitFullscreen);

      document.addEventListener('fullscreenchange', () => {
        if (state.isFullscreen && !state.isCssFullscreen && document.fullscreenElement !== shell) {
          state.isFullscreen = false;
          syncFullscreenUI();
        } else if (document.fullscreenElement === shell) {
          state.isFullscreen = true;
          state.isCssFullscreen = false;
          syncFullscreenUI();
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          if (tooltipEl && !tooltipEl.hidden) hideTooltip();
          if (state.isCssFullscreen) {
            e.preventDefault();
            exitFullscreen();
          }
        }
      });

      // Performance lifecycle: pause offscreen, closed-modal, or hidden-tab animations
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              state.inViewport = state.modalOpen ? entry.isIntersecting : false;
              syncMotionState();
            });
          },
          { threshold: 0.05 }
        );
        io.observe(shell);
      }

      document.addEventListener('visibilitychange', syncMotionState);
      window.addEventListener('portfolio:themechange', syncMotionState);
      if (typeof reducedMotionQuery.addEventListener === 'function') {
        reducedMotionQuery.addEventListener('change', () => {
          state.userPaused = reducedMotionQuery.matches;
          syncMotionState();
        });
      }

      if ('ResizeObserver' in window && stageEl) {
        const ro = new ResizeObserver(() => {
          if (state.modalOpen && state.view === 'universe') fitStageToView({ preserveZoomRatio: true });
        });
        ro.observe(stageEl);
      } else {
        window.addEventListener('resize', () => {
          if (state.modalOpen && state.view === 'universe') fitStageToView({ preserveZoomRatio: true });
        }, { passive: true });
      }
    }

    function getSafeTopPx() {
      const headerEl = document.querySelector('.site-header');
      const headerBottom = headerEl ? Math.ceil(headerEl.getBoundingClientRect().bottom) : 82;
      return Math.max(82, headerBottom + 10);
    }

    function positionCompactPopover(anchorEl) {
      if (!popEl || !anchorEl) return;
      const mobileSheet = window.innerWidth <= 640;
      popEl.classList.toggle('is-sheet', mobileSheet);
      if (mobileSheet) {
        popEl.style.left = '';
        popEl.style.top = '';
        return;
      }

      const rect = anchorEl.getBoundingClientRect();
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const vh = window.innerHeight;
      const safeTop = getSafeTopPx();
      const popRect = popEl.getBoundingClientRect();
      const popW = Math.min(364, popRect.width || 356);
      const popH = Math.min(vh - safeTop - 16, popRect.height || 310);

      let left = Math.max(12, Math.min(vw - popW - 12, rect.left + rect.width / 2 - popW / 2));
      const spaceBelow = vh - rect.bottom - 14;
      const spaceAbove = rect.top - safeTop - 12;
      const placeBelow = spaceBelow >= popH || spaceBelow >= spaceAbove;
      const rawTop = placeBelow ? rect.bottom + 10 : rect.top - popH - 10;
      let top = Math.max(safeTop, Math.min(vh - popH - 14, rawTop));

      // Keep desktop popover clear of the bottom-right GEDION floating launcher
      const orbEl = document.querySelector('.gedion-orb-wrap');
      if (orbEl) {
        const orbRect = orbEl.getBoundingClientRect();
        const overlapsOrb =
          left + popW > orbRect.left - 12 &&
          top + popH > orbRect.top - 12;
        if (overlapsOrb) {
          if (spaceAbove >= popH) {
            top = Math.max(safeTop, rect.top - popH - 10);
          } else {
            left = Math.max(12, Math.min(left, orbRect.left - popW - 14));
          }
        }
      }

      popEl.style.left = `${left.toFixed(1)}px`;
      popEl.style.top = `${top.toFixed(1)}px`;
    }

    function hideCompactPopover({ returnFocus = false } = {}) {
      window.clearTimeout(popHideTimer);
      if (!popEl) return;
      const wasOpen = !popEl.hidden || popEl.matches(':popover-open, .\\:popover-open');
      if (!wasOpen) return;
      const prevAnchor = activeAnchorBtn;
      if (typeof popEl.hidePopover === 'function') {
        try {
          if (popEl.matches(':popover-open, .\\:popover-open')) {
            popEl.hidePopover();
          }
        } catch {}
      }
      popEl.hidden = true;
      popEl.classList.remove('is-pinned', 'is-sheet');
      activePopSkillId = null;
      isPopPinned = false;
      compactChipEls.forEach((chip) => {
        chip.classList.remove('is-active');
        chip.setAttribute('aria-expanded', 'false');
      });
      if (returnFocus && prevAnchor) {
        prevAnchor.focus({ preventScroll: true });
      }
    }

    function renderCompactPopoverContent(skillId) {
      const skill = SKILL_MAP.get(skillId);
      if (!skill || !popEl) return false;
      activePopSkillId = skill.id;
      state.selectedId = skill.id;

      if (popLogo) popLogo.replaceChildren(createSvgFromMarkup(SKILL_LOGOS[skill.id] || ''));
      if (popCat) popCat.textContent = CATEGORY_LABELS[skill.category] || skill.category;
      if (popName) popName.textContent = skill.name;
      if (popPurpose) popPurpose.textContent = skill.purpose;
      if (popUsage) popUsage.textContent = skill.usage;

      if (popRelated && popRelatedWrap) {
        popRelated.replaceChildren();
        skill.related.forEach((relId) => {
          const rel = SKILL_MAP.get(relId);
          if (!rel) return;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'ts-pop-pill';
          btn.textContent = rel.name;
          btn.addEventListener('click', () => {
            const targetChip = compactChipEls.get(rel.id) || activeAnchorBtn;
            showCompactPopover(rel.id, targetChip, { pin: true });
          });
          popRelated.appendChild(btn);
        });
        popRelatedWrap.hidden = popRelated.childElementCount === 0;
      }

      if (popProjects) {
        popProjects.replaceChildren();
        if (skill.projects.length === 0) {
          const note = document.createElement('p');
          note.className = 'ts-pop-note';
          note.textContent =
            skill.id === 'java'
              ? 'Listed on resume for core software coursework.'
              : 'Listed on resume under Tools across project builds.';
          popProjects.appendChild(note);
        } else {
          skill.projects.forEach((pid) => {
            const proj = PROJECTS[pid];
            if (!proj) return;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'ts-pop-proj-btn';
            const span = document.createElement('span');
            span.textContent = proj.title;
            const ico = document.createElement('i');
            ico.className = 'fa-solid fa-arrow-up-right-from-square';
            ico.setAttribute('aria-hidden', 'true');
            btn.append(span, ico);
            btn.setAttribute('aria-label', `View ${proj.title} details`);
            btn.addEventListener('click', () => {
              hideCompactPopover();
              openPortfolioProject(proj.id);
            });
            popProjects.appendChild(btn);
          });
        }
      }
      return true;
    }

    function showCompactPopover(skillId, anchorEl, { pin = false } = {}) {
      if (!popEl || !renderCompactPopoverContent(skillId)) return;
      window.clearTimeout(popHideTimer);
      activeAnchorBtn = anchorEl || compactChipEls.get(skillId) || activeAnchorBtn;
      if (pin) isPopPinned = true;

      compactChipEls.forEach((chip, id) => {
        const isCurrent = id === skillId;
        chip.classList.toggle('is-active', isCurrent);
        chip.setAttribute('aria-expanded', String(isCurrent));
      });

      popEl.hidden = false;
      popEl.classList.toggle('is-pinned', isPopPinned);
      if (popClose) popClose.hidden = !isPopPinned && !coarsePointerQuery.matches;
      if (typeof popEl.showPopover === 'function') {
        try {
          if (!popEl.matches(':popover-open, .\\:popover-open')) {
            popEl.showPopover();
          }
        } catch {}
      }
      positionCompactPopover(activeAnchorBtn);
    }

    function renderCompactSkillsGrid() {
      compactGrid.replaceChildren();
      CATEGORIES.filter((c) => c.id !== 'all').forEach((cat) => {
        const catSkills = SKILLS.filter((s) => s.category === cat.id);
        if (catSkills.length === 0) return;

        const panel = document.createElement('section');
        panel.className = 'ts-category-panel surface-panel';
        panel.dataset.category = cat.id;
        panel.setAttribute('aria-label', cat.label);

        const head = document.createElement('div');
        head.className = 'ts-panel-head';
        const title = document.createElement('h3');
        title.className = 'ts-panel-title';
        title.textContent = cat.label;
        const count = document.createElement('span');
        count.className = 'ts-panel-count';
        count.textContent = String(catSkills.length);
        head.append(title, count);

        const chipsRow = document.createElement('div');
        chipsRow.className = 'ts-chips-row';

        catSkills.forEach((s) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'tech-skill-chip skill-node';
          btn.dataset.skillId = s.id;
          btn.dataset.skillName = s.name;
          btn.setAttribute('aria-expanded', 'false');
          btn.setAttribute('aria-controls', 'ts-skill-popover');

          const ico = document.createElement('span');
          ico.className = 'ts-chip-logo';
          ico.setAttribute('aria-hidden', 'true');
          ico.appendChild(createSvgFromMarkup(SKILL_LOGOS[s.id] || ''));

          const label = document.createElement('span');
          label.className = 'ts-chip-label';
          label.textContent = s.shortLabel;

          btn.append(ico, label);

          btn.addEventListener('pointerenter', (e) => {
            if (e.pointerType !== 'mouse' || isPopPinned) return;
            window.clearTimeout(popHideTimer);
            showCompactPopover(s.id, btn, { pin: false });
          });

          btn.addEventListener('pointerleave', (e) => {
            if (e.pointerType !== 'mouse' || isPopPinned) return;
            popHideTimer = window.setTimeout(() => {
              if (!isPopPinned) hideCompactPopover();
            }, 130);
          });

          btn.addEventListener('focus', () => {
            if (!isPopPinned) showCompactPopover(s.id, btn, { pin: false });
          });

          btn.addEventListener('blur', (e) => {
            const next = e.relatedTarget;
            if (next && (popEl?.contains(next) || next.classList?.contains('tech-skill-chip'))) return;
            if (!isPopPinned) {
              popHideTimer = window.setTimeout(() => {
                if (!isPopPinned && !popEl?.contains(document.activeElement)) {
                  hideCompactPopover();
                }
              }, 80);
            }
          });

          btn.addEventListener('click', (e) => {
            const wasPinnedSame = isPopPinned && activePopSkillId === s.id;
            if (wasPinnedSame) {
              hideCompactPopover();
              return;
            }
            showCompactPopover(s.id, btn, { pin: true });
            if (e.detail === 0) {
              popClose?.focus({ preventScroll: true });
            }
          });

          chipsRow.appendChild(btn);
          compactChipEls.set(s.id, btn);
        });

        panel.append(head, chipsRow);
        compactGrid.appendChild(panel);
      });
    }

    function wireCompactInteractions() {
      if (popEl && popEl.parentElement !== document.body) {
        document.body.appendChild(popEl);
      }
      if (popEl) {
        popEl.addEventListener('pointerenter', () => window.clearTimeout(popHideTimer));
        popEl.addEventListener('pointerleave', () => {
          if (isPopPinned) return;
          popHideTimer = window.setTimeout(() => {
            if (!isPopPinned) hideCompactPopover();
          }, 130);
        });
      }

      popClose?.addEventListener('click', () => hideCompactPopover({ returnFocus: true }));

      popUniverseBtn?.addEventListener('click', () => {
        const targetId = activePopSkillId || state.selectedId || 'python';
        hideCompactPopover();
        openUniverseModal({ view: 'universe', highlightId: targetId });
      });

      exploreBtn?.addEventListener('click', () => {
        hideCompactPopover();
        openUniverseModal({ view: 'universe' });
      });

      document.addEventListener('pointerdown', (e) => {
        if (!popEl || popEl.hidden) return;
        if (popEl.contains(e.target) || e.target.closest('.tech-skill-chip')) return;
        hideCompactPopover();
      });

      document.addEventListener('click', (e) => {
        if (!popEl || popEl.hidden) return;
        if (e.target.closest('a[href^="#"], .nav-search-btn, .hero-cta-btn--recruiter, .cert-org-inspect-btn, .project-details-btn, #theme-studio-trigger, #gedion-trigger')) {
          hideCompactPopover();
        }
      });

      window.addEventListener('hashchange', () => hideCompactPopover());

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && popEl && !popEl.hidden && !universeDialog.open) {
          e.preventDefault();
          hideCompactPopover({ returnFocus: true });
        }
      });

      window.addEventListener(
        'scroll',
        () => {
          if (!popEl || popEl.hidden || !activeAnchorBtn) return;
          const anchorRect = activeAnchorBtn.getBoundingClientRect();
          const safeTop = getSafeTopPx();
          if (anchorRect.bottom < safeTop + 4 || anchorRect.top > window.innerHeight - 12) {
            hideCompactPopover();
            return;
          }
          if (!popEl.classList.contains('is-sheet')) {
            positionCompactPopover(activeAnchorBtn);
          }
        },
        { passive: true }
      );

      window.addEventListener(
        'resize',
        () => {
          if (popEl && !popEl.hidden && activeAnchorBtn) {
            positionCompactPopover(activeAnchorBtn);
          }
        },
        { passive: true }
      );
    }

    function ensureUniverseMounted() {
      if (state.universeMounted) return;
      state.universeMounted = true;
      renderInitialDOM();
      wireControls();
      initStageInteractions();
      selectSkill(state.selectedId || 'python', { announceChange: false });
      refreshVisibility();
    }

    function openUniverseModal({ view = 'universe', highlightId = null, filterCategory = null } = {}) {
      hideCompactPopover();
      ensureUniverseMounted();

      if (filterCategory) {
        setSearchQuery('');
        setCategoryFilter(filterCategory, { scroll: false });
      }
      if (view === 'universe' || view === 'classic') {
        setViewMode(view);
      }
      if (highlightId) {
        const target = SKILL_MAP.get(highlightId);
        if (target && !skillMatchesFilter(target)) {
          setCategoryFilter('all', { scroll: false });
          setSearchQuery('');
        }
        if (target) selectSkill(target.id);
      }

      if (!universeDialog.open) {
        universeDialog.showModal();
      }
      state.modalOpen = true;
      state.inViewport = true;
      syncMotionState();

      window.requestAnimationFrame(() => {
        if (state.view === 'universe') {
          fitStageToView({ preserveZoomRatio: false });
        }
      });
      announce('Opened interactive Skill Universe modal.');
    }

    renderCompactSkillsGrid();
    wireCompactInteractions();

    universeDialog.addEventListener('close', () => {
      state.modalOpen = false;
      if (state.isFullscreen) exitFullscreen();
      syncMotionState();
      if (tooltipEl) tooltipEl.hidden = true;
    });

    // Public API for GEDION and verified UI automation (lazy-activates Skill Universe when requested)
    global.SkillUniverseAPI = Object.freeze({
      getState() {
        return {
          view: state.view,
          category: state.category,
          search: state.search,
          selectedId: state.selectedId,
          paused: state.userPaused,
          modalOpen: state.modalOpen,
          mounted: state.universeMounted,
          fullscreen: state.isFullscreen,
          zoomPercent: Math.round((state.scale / Math.max(0.1, state.fitScale)) * 100),
          visibleSkillIds: SKILLS.filter(skillMatchesFilter).map((s) => s.id),
        };
      },
      getCategories() {
        return CATEGORIES.map((c) => ({ ...c }));
      },
      getSkills() {
        return SKILLS.map((s) => ({
          id: s.id,
          name: s.name,
          category: s.category,
          categoryLabel: CATEGORY_LABELS[s.category],
          purpose: s.purpose,
          usage: s.usage,
          related: [...s.related],
          projects: [...s.projects],
        }));
      },
      openSection({ view = 'universe', scroll = false } = {}) {
        if (scroll) {
          section.scrollIntoView({ behavior: isGlobalAnimationsDisabled() ? 'auto' : 'smooth' });
        }
        openUniverseModal({ view: view === 'classic' ? 'classic' : 'universe' });
        return { ok: true, view: state.view };
      },
      setView(mode) {
        if (!state.modalOpen) openUniverseModal({ view: mode });
        else setViewMode(mode);
        return { ok: true, view: state.view };
      },
      highlightSkill(queryOrId, { scroll = false, openUniverse = true } = {}) {
        const needle = String(queryOrId || '').trim().toLowerCase();
        const found =
          SKILL_MAP.get(needle) ||
          SKILLS.find(
            (s) =>
              s.name.toLowerCase() === needle ||
              s.aliases.some((a) => a === needle) ||
              s.name.toLowerCase().includes(needle)
          );
        if (!found) return { ok: false, error: 'Skill not found.' };
        if (openUniverse) {
          openUniverseModal({ view: 'universe', highlightId: found.id });
        } else {
          if (scroll) section.scrollIntoView({ behavior: isGlobalAnimationsDisabled() ? 'auto' : 'smooth' });
          showCompactPopover(found.id, compactChipEls.get(found.id), { pin: true });
        }
        return {
          ok: true,
          skill: {
            id: found.id,
            name: found.name,
            categoryLabel: CATEGORY_LABELS[found.category],
            projects: found.projects.map((pid) => PROJECTS[pid]?.title).filter(Boolean),
          },
        };
      },
      filterByCategory(catId, { scroll = false } = {}) {
        const match = CATEGORIES.find((c) => c.id === catId);
        if (!match) return { ok: false, error: 'Category not found.' };
        if (scroll) {
          section.scrollIntoView({ behavior: isGlobalAnimationsDisabled() ? 'auto' : 'smooth' });
        }
        openUniverseModal({ filterCategory: match.id });
        const visible = SKILLS.filter(skillMatchesFilter);
        return {
          ok: true,
          category: match.id,
          categoryLabel: match.label,
          count: visible.length,
          skills: visible.map((s) => s.name),
        };
      },
      openProject(projectId) {
        if (!PROJECTS[projectId]) return { ok: false, error: 'Project not found.' };
        openPortfolioProject(projectId);
        return { ok: true, projectId };
      },
      resetView() {
        ensureUniverseMounted();
        resetUniverse();
        return { ok: true };
      },
    });
  }

  document.addEventListener('DOMContentLoaded', initSkillUniverse);
})(window);
