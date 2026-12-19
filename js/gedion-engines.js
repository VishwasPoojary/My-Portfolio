/**
 * GEDION-ENGINES.JS
 * Hybrid Intelligence Core:
 *  - Engine A: Verified Portfolio Knowledge Engine
 *  - Engine B: Safe Math, Unit Conversion, Date/Time & Allowlisted Action Engine
 *  - Intelligent Request Router (Instant + Advanced handoff)
 */

(function (global) {
  'use strict';

  /* ==========================================================================
     ENGINE A: CENTRALIZED VERIFIED PORTFOLIO KNOWLEDGE BASE
     ========================================================================== */
  const PORTFOLIO_KB = Object.freeze({
    identity: {
      name: 'Vishwas J',
      headline: 'Aspiring Software Developer & Cybersecurity Enthusiast',
      resumeHeadline: 'Aspiring Full Stack Developer | BCA Student',
      location: 'Kundapura, Karnataka, India',
      intro:
        'Third-year BCA student focused on software development, web technologies, and cybersecurity fundamentals, learning by building practical projects and responsive web interfaces.',
      careerInterests:
        'Web development, responsive UI architecture, full-stack web builds, cybersecurity fundamentals (such as website security evaluation and phishing signal detection), and software engineering internships.',
      openTo: 'Software development internships, web projects, and technical collaborations.',
    },

    skills: {
      portfolio: [
        {
          id: 'python',
          name: 'Python',
          aliases: ['python', 'py', 'pyhton'],
          category: 'Programming Languages',
          categoryId: 'programming',
          projects: ['cyberoptimus'],
          detail:
            'Used to build backend evaluation logic in CyberOptimus and studied through the SWAYAM NPTEL Python for Data Science (Elite) credential.',
        },
        {
          id: 'java',
          name: 'Java',
          aliases: ['java'],
          category: 'Programming Languages',
          categoryId: 'programming',
          projects: [],
          detail:
            'Listed under Programming on Vishwas J’s downloadable resume PDF (assets/vishwas_resume.pdf) and practiced during BCA software coursework.',
        },
        {
          id: 'javascript',
          name: 'JavaScript',
          aliases: ['javascript', 'js', 'vanilla', 'es6', 'javscript', 'ecmascript'],
          category: 'Programming Languages',
          categoryId: 'programming',
          projects: ['adaptiq', 'techmanthan', 'quizmaster', 'cyberoptimus'],
          detail:
            'Powers dynamic UI interactions in AdaptIQ, Tech Manthan 6.0, Quiz Master, CyberOptimus, this portfolio, and frontend components during his InAmigos Foundation internship.',
        },
        {
          id: 'sql',
          name: 'SQL',
          aliases: ['sql', 'relational', 'relational database'],
          category: 'Programming Languages',
          categoryId: 'programming',
          projects: ['cyberoptimus'],
          detail:
            'Applied for structured data management in CyberOptimus alongside foundational database design coursework.',
        },
        {
          id: 'html5',
          name: 'HTML5',
          aliases: ['html', 'html5', 'markup', 'semantic'],
          category: 'Frontend Development',
          categoryId: 'frontend',
          projects: ['adaptiq', 'techmanthan', 'quizmaster', 'cyberoptimus'],
          detail:
            'Used across AdaptIQ, Tech Manthan 6.0, Quiz Master, CyberOptimus, InAmigos Foundation work, and this portfolio with semantic landmarks, dialogs, and accessible form structure.',
        },
        {
          id: 'css3',
          name: 'CSS3',
          aliases: ['css', 'css3', 'flexbox', 'grid', 'styling', 'stylesheets'],
          category: 'Frontend Development',
          categoryId: 'frontend',
          projects: ['adaptiq', 'techmanthan', 'quizmaster', 'cyberoptimus'],
          detail:
            'Applied for CSS Grid, Flexbox, responsive media queries, keyframe animations, and multi-theme styling across personal and internship projects.',
        },
        {
          id: 'responsive-ui',
          name: 'Responsive UI',
          aliases: ['responsive', 'responsive ui', 'cross-device', 'ui', 'ux', 'frontend', 'web design'],
          category: 'Frontend Development',
          categoryId: 'frontend',
          projects: ['adaptiq', 'techmanthan', 'quizmaster'],
          detail:
            'Building adaptive layouts tested across mobile, tablet, and desktop viewports as part of InAmigos Foundation, AdaptIQ, and Tech Manthan 6.0.',
        },
        {
          id: 'flask',
          name: 'Flask',
          aliases: ['flask'],
          category: 'Backend Development',
          categoryId: 'backend',
          projects: ['cyberoptimus'],
          detail:
            'Listed on his downloadable resume PDF under Web Development and used as the Python backend framework in CyberOptimus.',
        },
        {
          id: 'sqlite',
          name: 'SQLite',
          aliases: ['sqlite'],
          category: 'Databases',
          categoryId: 'databases',
          projects: ['cyberoptimus'],
          detail:
            'Listed on his downloadable resume PDF under Databases and used alongside Python and Flask in CyberOptimus.',
        },
        {
          id: 'firebase',
          name: 'Firebase',
          aliases: ['firebase', 'hosting', 'firebase setup', 'firebase hosting'],
          category: 'Databases',
          categoryId: 'databases',
          projects: ['adaptiq', 'techmanthan'],
          detail:
            'Handled Firebase setup and hosting workflows collaboratively during AdaptIQ, and listed for Tech Manthan 6.0 and Databases on his resume.',
        },
        {
          id: 'git',
          name: 'Git',
          aliases: ['git', 'version control'],
          category: 'Development Tools',
          categoryId: 'tools',
          projects: ['adaptiq', 'techmanthan', 'quizmaster'],
          detail:
            'Listed under Tools on his downloadable resume PDF and used for source tracking across his repositories.',
        },
        {
          id: 'github',
          name: 'GitHub',
          aliases: ['github'],
          category: 'Development Tools',
          categoryId: 'tools',
          projects: ['adaptiq', 'techmanthan', 'quizmaster'],
          detail:
            'Listed under Tools on his resume PDF and used to host source repositories and GitHub Pages deployments for AdaptIQ, Tech Manthan 6.0, Quiz Master, and this portfolio.',
        },
        {
          id: 'vscode',
          name: 'VS Code',
          aliases: ['vscode', 'vs code', 'visual studio code'],
          category: 'Development Tools',
          categoryId: 'tools',
          projects: [],
          detail:
            'Listed under Tools on his downloadable resume PDF as his primary development editor.',
        },
        {
          id: 'web-security',
          name: 'Web Security',
          aliases: ['web security', 'cybersecurity', 'cyber', 'phishing', 'scanner', 'infosec'],
          category: 'Security & Concepts',
          categoryId: 'other',
          projects: ['cyberoptimus'],
          detail:
            'Applied in CyberOptimus to evaluate website security posture, detect phishing indicators, check password strength, and support file inspection workflows.',
        },
      ],
      resumeAdditional: [],
      unlistedCommonTech: [
        'react', 'angular', 'vue', 'svelte', 'nextjs', 'next.js', 'typescript', 'node', 'nodejs',
        'express', 'django', 'spring', 'c++', 'cpp', 'csharp', 'c#', 'rust', 'golang',
        'php', 'ruby', 'rails', 'kotlin', 'swift', 'flutter', 'dart', 'mongodb', 'postgres',
        'postgresql', 'mysql', 'docker', 'kubernetes', 'aws', 'azure', 'gcp', 'terraform',
        'graphql', 'tailwind', 'bootstrap', 'pandas', 'numpy', 'tensorflow', 'pytorch', 'linux',
      ],
    },

    projects: {
      adaptiq: {
        id: 'adaptiq',
        title: 'AdaptIQ',
        aliases: ['adaptiq', 'adaptive learning', 'learning platform'],
        category: 'Adaptive Learning',
        summary:
          'An adaptive web learning platform providing personalized quiz assessments and interactive study tools for students.',
        details:
          'Developed collaboratively as a team web project, with Vishwas J leading responsive frontend layout, interactive UI workflows, and Firebase setup/hosting.',
        moreDetails:
          'AdaptIQ delivers structured concept review and adaptive practice tracks for learners. Visitors can also inspect the dedicated Collaborators page showing each contributing team member.',
        tags: ['HTML', 'CSS', 'JavaScript', 'Firebase Setup'],
        demoUrl: 'https://vishwaspoojary.github.io/AdaptIQ/',
        githubUrl: 'https://github.com/VishwasPoojary/AdaptIQ',
      },
      cyberoptimus: {
        id: 'cyberoptimus',
        title: 'CyberOptimus',
        aliases: ['cyberoptimus', 'cyber optimus', 'phishing detector', 'website scanner'],
        category: 'Security Assessment',
        summary:
          'An AI-assisted cybersecurity platform designed to evaluate website security, detect phishing indicators, and inspect files.',
        details:
          'Evaluates website security posture, checks phishing indicators, and supports structured file inspection workflows using Python, SQL, and Web Security principles.',
        moreDetails:
          'His downloadable resume PDF additionally notes Flask, SQLite, HTML, CSS, JavaScript, and a password strength checker module alongside the website scanner, phishing detection, and file analyzer.',
        tags: ['Python', 'SQL', 'Web Security'],
        demoUrl: 'https://cyberoptimus.onrender.com',
        githubUrl: 'https://github.com/VishwasPoojary',
      },
      techmanthan: {
        id: 'techmanthan',
        title: 'Tech Manthan (Tech Manthan 6.0)',
        aliases: ['tech manthan', 'techmanthan', 'technical fest', 'manthan'],
        category: 'Event Web Portal',
        summary:
          'A college technical fest website facilitating event information, competition schedules, and online participant registration.',
        details:
          'Structured portal presenting fest events, competition schedules, and registration workflows with responsive layout design.',
        moreDetails:
          'Built collaboratively for a college tech fest (with a dedicated collaborators showcase page). His resume PDF also lists Firebase alongside HTML, CSS, and JavaScript.',
        tags: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
        demoUrl: 'https://vishwaspoojary.github.io/Tech-Manthan-6.0/',
        githubUrl: 'https://github.com/VishwasPoojary/Tech-Manthan-6.0',
      },
      quizmaster: {
        id: 'quizmaster',
        title: 'Quiz Master',
        aliases: ['quiz master', 'quizmaster', 'quiz website'],
        category: 'Interactive Quiz',
        summary:
          'An interactive quiz website designed for conducting technical and educational quizzes with a simple and engaging user experience.',
        details:
          'Focused single-purpose quiz application built with semantic HTML, responsive CSS, and interactive JavaScript question-and-answer feedback.',
        moreDetails:
          'Hosted live on GitHub Pages with source code publicly inspectable on GitHub.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        demoUrl: 'https://vishwaspoojary.github.io/Quiz_Master/',
        githubUrl: 'https://github.com/VishwasPoojary/Quiz_Master',
      },
    },

    experience: [
      {
        role: 'Web Developer Intern',
        organization: 'InAmigos Foundation (IAF) • Social Impact Organisation',
        period: 'Aug 2026 – Present',
        location: 'Remote / India',
        summary:
          'Developing and maintaining responsive web interfaces for social impact initiatives using clean semantic HTML, modular CSS, and vanilla JavaScript, improving accessibility and cross-device layout consistency.',
        tech: ['HTML', 'CSS', 'JavaScript', 'Responsive UI'],
      },
    ],

    education: [
      {
        id: 'bca',
        degree: 'Bachelor of Computer Applications (BCA)',
        period: '2024 – 2027',
        status: 'Currently Pursuing',
        institution: 'Dr. B.B. Hegde First Grade College, Kundapura',
      },
      {
        id: 'puc',
        degree: 'Pre-University Course (PUC)',
        period: '2022 – 2024',
        status: 'Score: 90.3%',
        institution: 'SV Pre-University College, Gangolli',
      },
      {
        id: 'sslc',
        degree: 'Secondary School Leaving Certificate (SSLC)',
        period: 'Completed 2022',
        status: 'Score: 78.88%',
        institution: 'Stella Maris English Medium School, Gangolli',
      },
    ],

    certifications: [
      { title: 'AI Fundamentals', issuer: 'IBM SkillsBuild', status: 'Completed' },
      { title: 'Introduction to Cloud Computing', issuer: 'Infosys Springboard', status: 'Completed' },
      { title: 'Python for Data Science', issuer: 'SWAYAM NPTEL', status: 'Completed (Elite certificate)' },
      { title: 'Lifelong Professional Skills', issuer: 'IBM SkillsBuild', status: 'Completed' },
    ],

    links: {
      resumeUrl: 'assets/vishwas_resume.pdf',
      resumeFilename: 'Vishwas_J_Resume.pdf',
      email: 'vishwaspoojary140@gmail.com',
      github: 'https://github.com/VishwasPoojary',
      linkedin: 'https://www.linkedin.com/in/vishwas-poojary-819846378/',
    },
  });

  const ACTION_PILLS = Object.freeze({
    projects: { label: 'Explore Projects', icon: 'fa-solid fa-layer-group', kind: 'section', target: '#projects' },
    skills: { label: 'View Technical Skills', icon: 'fa-solid fa-microchip', kind: 'section', target: '#skills' },
    experience: { label: 'View Experience', icon: 'fa-solid fa-briefcase', kind: 'section', target: '#experience' },
    education: { label: 'View Education', icon: 'fa-solid fa-graduation-cap', kind: 'section', target: '#education' },
    certifications: { label: 'View Certifications', icon: 'fa-solid fa-award', kind: 'section', target: '#certifications' },
    recruiter: { label: 'Open Recruiter Mode', icon: 'fa-solid fa-id-badge', kind: 'recruiter' },
    resume: {
      label: 'Download Resume',
      icon: 'fa-solid fa-file-arrow-down',
      kind: 'download',
      href: PORTFOLIO_KB.links.resumeUrl,
      download: PORTFOLIO_KB.links.resumeFilename,
    },
    github: { label: 'Visit GitHub', icon: 'fa-brands fa-github', kind: 'external', href: PORTFOLIO_KB.links.github },
    linkedin: { label: 'Visit LinkedIn', icon: 'fa-brands fa-linkedin-in', kind: 'external', href: PORTFOLIO_KB.links.linkedin },
    contact: { label: 'Contact Vishwas', icon: 'fa-solid fa-envelope', kind: 'contact' },
    enableAdvanced: { label: 'Enable Advanced AI Mode', icon: 'fa-solid fa-microchip', kind: 'enableAdvanced' },
  });

  /* ==========================================================================
     TOKENIZATION & FUZZY MATCHING
     ========================================================================== */
  const VOCABULARY = [
    'vishwas', 'about', 'who', 'yourself', 'background', 'location', 'kundapura', 'gangolli',
    'skills', 'skill', 'universe', 'classic', 'stack', 'technology', 'technologies', 'programming', 'languages', 'language',
    'frontend', 'backend', 'databases', 'database', 'tools', 'filter', 'highlight', 'focus', 'select',
    'python', 'javascript', 'html', 'html5', 'css', 'css3', 'sql', 'sqlite', 'flask', 'java',
    'firebase', 'responsive', 'cybersecurity', 'security', 'phishing', 'git', 'github', 'vscode',
    'project', 'projects', 'adaptiq', 'cyberoptimus', 'techmanthan', 'quizmaster',
    'education', 'qualification', 'qualifications', 'academic', 'college', 'degree', 'study',
    'bca', 'puc', 'sslc', 'percentage', 'score', 'marks', 'cgpa', 'gpa',
    'experience', 'internship', 'intern', 'inamigos', 'work',
    'certification', 'certifications', 'certificate', 'certificates', 'credential', 'credentials',
    'ibm', 'infosys', 'nptel', 'swayam', 'cloud', 'fundamentals', 'lifelong',
    'resume', 'cv', 'download', 'pdf', 'recruiter', 'hire', 'suitable', 'fit',
    'contact', 'email', 'mail', 'linkedin', 'reach', 'collaborate', 'message',
    'theme', 'midnight', 'purple', 'pure', 'light', 'ocean', 'blue', 'cyber', 'emerald',
    'obsidian', 'gold', 'crimson', 'red', 'arctic', 'amoled', 'black', 'system', 'default', 'restore',
    'navigate', 'scroll', 'open', 'show', 'explain', 'detail', 'details', 'more',
    'salary', 'stipend', 'notice', 'availability', 'phone', 'gedion', 'classes', 'objects',
  ];

  function levenshtein(a, b) {
    if (a === b) return 0;
    const al = a.length;
    const bl = b.length;
    if (al === 0) return bl;
    if (bl === 0) return al;
    const dp = new Array(bl + 1);
    for (let j = 0; j <= bl; j++) dp[j] = j;
    for (let i = 1; i <= al; i++) {
      let prev = dp[0];
      dp[0] = i;
      for (let j = 1; j <= bl; j++) {
        const tmp = dp[j];
        dp[j] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, dp[j], dp[j - 1]);
        prev = tmp;
      }
    }
    return dp[bl];
  }

  function normalizeText(input) {
    return String(input || '')
      .toLowerCase()
      .replace(/\b(what's|whats)\b/g, 'what is')
      .replace(/\b(who's|whos)\b/g, 'who is')
      .replace(/\b(where's|wheres)\b/g, 'where is')
      .replace(/\b(he's|hes)\b/g, 'he is')
      .replace(/\b(doesn't|doesnt)\b/g, 'does not')
      .replace(/\b(can't|cant)\b/g, 'cannot')
      .replace(/tech[\s-]*manthan(\s*6\.?0)?/g, 'techmanthan')
      .replace(/quiz[\s-]*master/g, 'quizmaster')
      .replace(/cyber[\s-]*optimus/g, 'cyberoptimus')
      .replace(/vs[\s-]*code/g, 'vscode')
      .replace(/[^a-z0-9+#.\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function correctTokens(rawNormalized) {
    const rawTokens = rawNormalized ? rawNormalized.split(' ') : [];
    const corrected = rawTokens.map((tok) => {
      if (VOCABULARY.includes(tok) || PORTFOLIO_KB.skills.unlistedCommonTech.includes(tok) || tok.length < 4) {
        return tok;
      }
      const maxDist = tok.length >= 7 ? 2 : 1;
      let best = tok;
      let bestDist = maxDist + 1;
      for (const word of VOCABULARY) {
        if (Math.abs(word.length - tok.length) > maxDist) continue;
        const d = levenshtein(tok, word);
        if (d < bestDist) {
          bestDist = d;
          best = word;
          if (d === 1) break;
        }
      }
      return best;
    });
    const joinedText = corrected.join(' ');
    return {
      raw: rawNormalized,
      tokens: corrected,
      joined: joinedText,
      hasAny(words) {
        return words.some((w) => {
          if (w.indexOf(' ') !== -1) {
            return joinedText.includes(w) || rawNormalized.includes(w);
          }
          return corrected.includes(w);
        });
      },
    };
  }

  /* ==========================================================================
     ENGINE B1: SAFE RECURSIVE-DESCENT MATH EVALUATOR (ZERO eval())
     ========================================================================== */
  const MATH_FUNCS = Object.freeze({
    sqrt: (x) => Math.sqrt(x),
    abs: (x) => Math.abs(x),
    round: (x) => Math.round(x),
    floor: (x) => Math.floor(x),
    ceil: (x) => Math.ceil(x),
    pow: (a, b) => Math.pow(a, b),
    min: (...args) => Math.min(...args),
    max: (...args) => Math.max(...args),
    sin: (x) => Math.sin(x),
    cos: (x) => Math.cos(x),
    tan: (x) => Math.tan(x),
    log: (x) => Math.log10(x),
    ln: (x) => Math.log(x),
  });

  function formatNumber(n) {
    if (!Number.isFinite(n)) return null;
    if (Object.is(n, -0)) n = 0;
    const rounded = Math.abs(n - Math.round(n)) < 1e-12 ? Math.round(n) : Number(n.toPrecision(12));
    return String(rounded);
  }

  function preprocessMathPhrase(rawInput) {
    let s = String(rawInput || '').trim();
    if (!s) return null;

    // Strip natural question wrappers
    s = s
      .replace(/^(please\s+)?(what\s+is|what's|whats|calculate|compute|evaluate|solve|find|how\s+much\s+is)\s+/i, '')
      .replace(/[?=]+$/g, '')
      .trim();

    // Remove thousand commas (1,250 -> 1250) without breaking pow(2, 8)
    s = s.replace(/(\d),(\d{3})(?!\d)/g, '$1$2');

    // Convert natural operators & functions cleanly
    s = s
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/\*\*/g, '^')
      .replace(/\b(\d+(?:\.\d+)?)\s*(?:%|percent)\s+of\s+([+\-]?\d+(?:\.\d+)?|\([^)]+\))/gi, '(($1/100)*($2))')
      .replace(/\bsquare\s+root\s+of\s+([+\-]?\d+(?:\.\d+)?|\([^)]+\))/gi, 'sqrt($1)')
      .replace(/\b(\d+(?:\.\d+)?|\([^)]+\))\s+squared\b/gi, '(($1)^2)')
      .replace(/\b(\d+(?:\.\d+)?|\([^)]+\))\s+cubed\b/gi, '(($1)^3)')
      .replace(/\b(?:raised\s+to\s+the\s+power\s+of|to\s+the\s+power\s+of|raised\s+to|power\s+of)\b/gi, '^')
      .replace(/\b(?:multiplied\s+by|times|into)\b/gi, '*')
      .replace(/\b(?:divided\s+by|over)\b/gi, '/')
      .replace(/\b(?:added\s+to|plus)\b/gi, '+')
      .replace(/\b(?:minus|less)\b/gi, '-')
      .replace(/\b(?:modulo|mod)\b/gi, '%');

    // Must contain at least one digit and an arithmetic operator/function/percent to qualify as math
    const hasMathSignal =
      (/\d/.test(s) && /[+\-*/^%]/.test(s)) ||
      /\b(sqrt|pow|abs|round|floor|ceil|min|max|sin|cos|tan|log|ln)\s*\(/i.test(s);
    if (!hasMathSignal) return null;
    if (/[^0-9a-zA-Z+\-*/^%().,\s]/.test(s)) return null;

    return s;
  }

  function tokenizeMath(expr) {
    const tokens = [];
    let i = 0;
    while (i < expr.length) {
      const ch = expr[i];
      if (/\s/.test(ch)) {
        i += 1;
        continue;
      }
      if (/[0-9.]/.test(ch)) {
        let numStr = '';
        let dots = 0;
        while (i < expr.length && /[0-9.]/.test(expr[i])) {
          if (expr[i] === '.') dots += 1;
          numStr += expr[i++];
        }
        if (dots > 1 || numStr === '.') throw new Error('Invalid number syntax.');
        tokens.push({ type: 'num', value: Number(numStr) });
        continue;
      }
      if (/[a-zA-Z]/.test(ch)) {
        let id = '';
        while (i < expr.length && /[a-zA-Z]/.test(expr[i])) id += expr[i++];
        tokens.push({ type: 'id', value: id.toLowerCase() });
        continue;
      }
      if ('+-*/^%(),'.includes(ch)) {
        tokens.push({ type: 'op', value: ch });
        i += 1;
        continue;
      }
      throw new Error(`Unsupported token "${ch}".`);
    }
    return tokens;
  }

  function safeEvaluateMath(rawInput) {
    const cleaned = preprocessMathPhrase(rawInput);
    if (!cleaned) return null;

    try {
      const tokens = tokenizeMath(cleaned);
      if (tokens.length === 0) return null;
      let pos = 0;
      const peek = () => tokens[pos] || null;
      const consume = () => tokens[pos++];

      function parseExpr() {
        let left = parseTerm();
        while (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
          const op = consume().value;
          const right = parseTerm();
          left = op === '+' ? left + right : left - right;
        }
        return left;
      }

      function parseTerm() {
        let left = parseUnary();
        while (peek() && peek().type === 'op' && (peek().value === '*' || peek().value === '/' || peek().value === '%')) {
          const op = consume().value;
          // Support trailing % when nothing follows or before binary lower-prec op (e.g. "50% + 1")
          if (op === '%' && (!peek() || (peek().type === 'op' && '+-),'.includes(peek().value)))) {
            left = left / 100;
            continue;
          }
          const right = parseUnary();
          if ((op === '/' || op === '%') && right === 0) {
            throw new Error('Cannot divide by zero.');
          }
          if (op === '*') left *= right;
          else if (op === '/') left /= right;
          else left %= right;
        }
        return left;
      }

      function parseUnary() {
        if (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
          const op = consume().value;
          const val = parseUnary();
          return op === '-' ? -val : val;
        }
        return parsePower();
      }

      function parsePower() {
        const base = parsePostfix();
        if (peek() && peek().type === 'op' && peek().value === '^') {
          consume();
          const exp = parseUnary();
          return Math.pow(base, exp);
        }
        return base;
      }

      function parsePostfix() {
        let val = parsePrimary();
        while (
          peek() &&
          peek().type === 'op' &&
          peek().value === '%' &&
          (!tokens[pos + 1] || (tokens[pos + 1].type === 'op' && '+-*/^),'.includes(tokens[pos + 1].value)))
        ) {
          consume();
          val /= 100;
        }
        return val;
      }

      function parsePrimary() {
        const tok = peek();
        if (!tok) throw new Error('Unexpected end of expression.');
        if (tok.type === 'num') {
          consume();
          return tok.value;
        }
        if (tok.type === 'op' && tok.value === '(') {
          consume();
          const val = parseExpr();
          if (!peek() || peek().value !== ')') throw new Error('Mismatched parentheses.');
          consume();
          return val;
        }
        if (tok.type === 'id') {
          consume();
          if (tok.value === 'pi') return Math.PI;
          if (tok.value === 'e') return Math.E;
          const fn = MATH_FUNCS[tok.value];
          if (!fn || !peek() || peek().value !== '(') {
            throw new Error(`Unsupported symbol "${tok.value}".`);
          }
          consume(); // '('
          const args = [];
          if (peek() && peek().value !== ')') {
            args.push(parseExpr());
            while (peek() && peek().value === ',') {
              consume();
              args.push(parseExpr());
            }
          }
          if (!peek() || peek().value !== ')') throw new Error('Missing closing parenthesis.');
          consume(); // ')'
          if (args.length === 0) throw new Error('Function expects an argument.');
          const out = fn(...args);
          if (Number.isNaN(out)) throw new Error('Math domain error (e.g., negative square root).');
          return out;
        }
        throw new Error('Invalid expression.');
      }

      const result = parseExpr();
      if (pos < tokens.length) return null; // Trailing words indicate non-pure expression
      const formatted = formatNumber(result);
      if (formatted === null) {
        return { ok: false, error: 'Result overflows standard numeric precision.' };
      }
      return { ok: true, expression: cleaned, result: formatted };
    } catch (err) {
      if (err.message === 'Cannot divide by zero.' || err.message.startsWith('Math domain error') || err.message === 'Mismatched parentheses.') {
        return { ok: false, error: err.message };
      }
      return null;
    }
  }

  /* ==========================================================================
     ENGINE B2: UNIT CONVERSIONS & LOCAL DATE/TIME
     ========================================================================== */
  const UNIT_ALIASES = Object.freeze({
    km: ['length', 1000, 'km'], kilometer: ['length', 1000, 'km'], kilometers: ['length', 1000, 'km'],
    m: ['length', 1, 'm'], meter: ['length', 1, 'm'], meters: ['length', 1, 'm'],
    cm: ['length', 0.01, 'cm'], centimeter: ['length', 0.01, 'cm'], centimeters: ['length', 0.01, 'cm'],
    mm: ['length', 0.001, 'mm'],
    mi: ['length', 1609.344, 'mi'], mile: ['length', 1609.344, 'mi'], miles: ['length', 1609.344, 'mi'],
    ft: ['length', 0.3048, 'ft'], foot: ['length', 0.3048, 'ft'], feet: ['length', 0.3048, 'ft'],
    in: ['length', 0.0254, 'in'], inch: ['length', 0.0254, 'in'], inches: ['length', 0.0254, 'in'],
    kg: ['mass', 1000, 'kg'], kilogram: ['mass', 1000, 'kg'], kilograms: ['mass', 1000, 'kg'],
    g: ['mass', 1, 'g'], gram: ['mass', 1, 'g'], grams: ['mass', 1, 'g'],
    lb: ['mass', 453.59237, 'lb'], lbs: ['mass', 453.59237, 'lb'], pound: ['mass', 453.59237, 'lb'], pounds: ['mass', 453.59237, 'lb'],
    oz: ['mass', 28.349523125, 'oz'], ounce: ['mass', 28.349523125, 'oz'], ounces: ['mass', 28.349523125, 'oz'],
    b: ['data', 1, 'B'], byte: ['data', 1, 'B'], bytes: ['data', 1, 'B'],
    kb: ['data', 1024, 'KB'], mb: ['data', 1024 ** 2, 'MB'], gb: ['data', 1024 ** 3, 'GB'], tb: ['data', 1024 ** 4, 'TB'],
    s: ['time', 1, 'sec'], sec: ['time', 1, 'sec'], secs: ['time', 1, 'sec'], second: ['time', 1, 'sec'], seconds: ['time', 1, 'sec'],
    min: ['time', 60, 'min'], mins: ['time', 60, 'min'], minute: ['time', 60, 'min'], minutes: ['time', 60, 'min'],
    h: ['time', 3600, 'hr'], hr: ['time', 3600, 'hr'], hrs: ['time', 3600, 'hr'], hour: ['time', 3600, 'hr'], hours: ['time', 3600, 'hr'],
    day: ['time', 86400, 'days'], days: ['time', 86400, 'days'],
    c: ['temp', 1, '°C'], celsius: ['temp', 1, '°C'],
    f: ['temp', 1, '°F'], fahrenheit: ['temp', 1, '°F'],
    k: ['temp', 1, 'K'], kelvin: ['temp', 1, 'K'],
  });

  function evaluateUnitConversion(rawInput) {
    const m = String(rawInput || '')
      .trim()
      .toLowerCase()
      .match(/(?:convert\s+|what\s+is\s+)?([+\-]?\d+(?:\.\d+)?)\s*([a-z]+)\s+(?:to|in|into|as)\s+([a-z]+)\??$/i);
    if (!m) return null;

    const val = Number(m[1]);
    const fromDef = UNIT_ALIASES[m[2]];
    const toDef = UNIT_ALIASES[m[3]];
    if (!fromDef || !toDef || fromDef[0] !== toDef[0] || !Number.isFinite(val)) return null;

    let out;
    if (fromDef[0] === 'temp') {
      const f = fromDef[2];
      const t = toDef[2];
      const celsius = f === '°C' ? val : f === '°F' ? (val - 32) * (5 / 9) : val - 273.15;
      out = t === '°C' ? celsius : t === '°F' ? celsius * (9 / 5) + 32 : celsius + 273.15;
    } else {
      out = (val * fromDef[1]) / toDef[1];
    }

    const formatted = Number(out.toPrecision(6));
    return {
      source: `${val} ${fromDef[2]}`,
      target: `${formatted} ${toDef[2]}`,
    };
  }

  function evaluateDateTime(rawInput) {
    const norm = normalizeText(rawInput);
    const asksTime = /\b(current time|what time|time is it|time right now|today s date|current date|what date|what day|todays date)\b/.test(norm);
    if (!asksTime) return null;

    const now = new Date();
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local Time';
    const dateStr = now.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const timeStr = now.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    return {
      paragraphs: [
        `Current local date and time (${tz}):`,
        `${dateStr} at ${timeStr}.`,
      ],
    };
  }

  /* ==========================================================================
     ENGINE B3: STRICT ALLOWLISTED WEBSITE COMMANDS
     ========================================================================== */
  const THEME_COMMAND_MAP = Object.freeze({
    'midnight-purple': { label: 'Midnight Purple', aliases: ['midnight purple', 'midnight', 'purple theme', 'default theme', 'original theme', 'default'] },
    'pure-light': { label: 'Pure Light', aliases: ['pure light', 'light mode', 'light theme', 'white theme'] },
    'ocean-blue': { label: 'Ocean Blue', aliases: ['ocean blue', 'ocean', 'cyan theme', 'blue theme'] },
    'cyber-emerald': { label: 'Cyber Emerald', aliases: ['cyber emerald', 'emerald', 'green theme'] },
    'obsidian-gold': { label: 'Obsidian Gold', aliases: ['obsidian gold', 'gold', 'amber theme'] },
    'crimson-red': { label: 'Crimson Red', aliases: ['crimson red', 'crimson', 'red theme'] },
    'arctic-blue': { label: 'Arctic Blue', aliases: ['arctic blue', 'arctic', 'ice blue'] },
    'amoled-black': { label: 'AMOLED Black', aliases: ['amoled black', 'amoled', 'pure black', 'dark mode'] },
    system: { label: 'System Default', aliases: ['system default', 'system theme', 'device theme'] },
  });

  function waitForCondition(predicate, timeoutMs = 350) {
    return new Promise((resolve) => {
      if (predicate()) {
        resolve(true);
        return;
      }
      const start = performance.now();
      function step() {
        if (predicate()) {
          resolve(true);
          return;
        }
        if (performance.now() - start >= timeoutMs) {
          resolve(false);
          return;
        }
        window.requestAnimationFrame(step);
      }
      window.requestAnimationFrame(step);
    });
  }

  async function executeAllowlistedCommand(rawInput) {
    const norm = normalizeText(rawInput);
    const tokens = norm.split(' ');
    const hasImperative = /\b(change|switch|set|apply|restore|reset|open|show|go|navigate|scroll|jump|download|visit|take)\b/.test(norm);

    // 1. Restore default theme
    if (
      /\b(restore|reset)\b/.test(norm) &&
      /\b(default|theme|appearance|colors|midnight)\b/.test(norm)
    ) {
      const resetBtn = document.getElementById('theme-reset-btn');
      const midnightBtn = document.querySelector('[data-theme-choice="midnight-purple"]');
      if (resetBtn) {
        resetBtn.click();
      } else if (midnightBtn) {
        midnightBtn.click();
      } else {
        return {
          ok: false,
          message: 'Theme reset controls are not present in this page.',
        };
      }
      await waitForCondition(() => document.documentElement.getAttribute('data-theme') === 'midnight-purple', 450);
      const activeAfter = document.documentElement.getAttribute('data-theme');
      if (activeAfter === 'midnight-purple') {
        return {
          ok: true,
          topic: 'action',
          paragraphs: ['Restored the default **Midnight Purple** theme and verified it is now active (`data-theme="midnight-purple"`).'],
        };
      }
      return {
        ok: false,
        topic: 'action',
        paragraphs: [`Attempted to reset the theme, but the active theme remained "${activeAfter}". You can adjust it directly in Theme Studio at the top right.`],
      };
    }

    // 2. Theme switching
    if ((hasImperative && /\b(theme|mode|appearance|color|colour)\b/.test(norm)) || /\b(change|switch|apply)\b.*\b(to|into)\b/.test(norm)) {
      for (const [themeId, meta] of Object.entries(THEME_COMMAND_MAP)) {
        if (meta.aliases.some((alias) => norm.includes(alias))) {
          const btn = document.querySelector(`[data-theme-choice="${themeId}"]`);
          if (!btn) {
            return {
              ok: false,
              topic: 'action',
              paragraphs: [`Theme Studio option "${meta.label}" was not found on this page.`],
            };
          }
          btn.click();
          await waitForCondition(() => document.documentElement.getAttribute('data-theme') === themeId, 450);
          const verifiedTheme = document.documentElement.getAttribute('data-theme');
          if (verifiedTheme === themeId) {
            return {
              ok: true,
              topic: 'action',
              paragraphs: [`Switched the website theme to **${meta.label}** and verified the change is active.`],
            };
          }
          return {
            ok: false,
            topic: 'action',
            paragraphs: [`Tried applying ${meta.label}, but current theme reads "${verifiedTheme}".`],
          };
        }
      }
    }

    // 3. Resume download command
    if (/\b(download|get|save|fetch)\b/.test(norm) && /\b(resume|cv|pdf)\b/.test(norm)) {
      const link = document.querySelector(`a[href="${PORTFOLIO_KB.links.resumeUrl}"][download]`);
      if (!link) {
        return {
          ok: false,
          topic: 'resume',
          paragraphs: ['The resume download element was not found in the DOM, though the PDF path is `assets/vishwas_resume.pdf`.'],
          actions: [ACTION_PILLS.resume],
        };
      }
      link.click();
      return {
        ok: true,
        topic: 'resume',
        paragraphs: [
          `Triggered download of Vishwas J's resume (**${PORTFOLIO_KB.links.resumeFilename}**). If your browser paused automatic downloads, use the direct button below.`,
        ],
        actions: [ACTION_PILLS.resume, ACTION_PILLS.recruiter],
      };
    }

    // 4. Open Recruiter Mode command
    if (hasImperative && /\b(recruiter|overview|brief)\b/.test(norm)) {
      const recTrig = document.getElementById('recruiter-mode-trigger');
      const recDlg = document.getElementById('recruiter-mode-dialog');
      if (!recDlg || !recTrig) {
        return {
          ok: false,
          topic: 'action',
          paragraphs: ['Recruiter Mode dialog was not found on this page.'],
        };
      }
      if (!recDlg.open) recTrig.click();
      const isOpen = await waitForCondition(() => recDlg.open === true, 150);
      return {
        ok: isOpen,
        topic: 'action',
        shouldMinimizeMobile: true,
        paragraphs: [
          isOpen
            ? 'Opened **Recruiter Mode** (verified active). You can review his profile summary, links, or print it directly.'
            : 'Attempted to open Recruiter Mode, but the dialog did not report an open state.',
        ],
      };
    }

    // 5. Open specific Project Details modal
    if (/\b(open|inspect|modal|dialog)\b/.test(norm)) {
      for (const proj of Object.values(PORTFOLIO_KB.projects)) {
        if (proj.aliases.some((alias) => norm.includes(alias)) || tokens.includes(proj.id)) {
          const btn = document.querySelector(`.project-details-btn[data-project-id="${proj.id}"]`);
          const dlg = document.getElementById('project-detail-dialog');
          if (!btn || !dlg) break;
          btn.click();
          const opened = await waitForCondition(() => dlg.open === true, 150);
          if (opened) {
            return {
              ok: true,
              topic: 'project',
              entity: proj.id,
              paragraphs: [`Opened the project inspector modal for **${proj.title}**.`],
            };
          }
        }
      }
    }

    // 5b. Skill Universe Commands: Highlight Tech, Filter Category, Open Universe/Classic View
    if (global.SkillUniverseAPI) {
      const hasSkillActionVerb = /\b(highlight|focus|select|locate|spotlight|pinpoint|inspect|show)\b/.test(norm);
      const mentionsUniverse = /\b(skill universe|universe|skills section|classic view|constellation)\b/.test(norm);

      // Highlight a specific technology node (avoid stealing general coding prompts or "explain CyberOptimus")
      if (hasSkillActionVerb && (!/\bexplain\b/.test(norm) || mentionsUniverse)) {
        const matchedSkill = PORTFOLIO_KB.skills.portfolio.find((s) =>
          s.aliases.some((alias) => tokens.includes(alias) || (alias.includes(' ') && norm.includes(alias)))
        );
        const mentionsProjectName = Object.values(PORTFOLIO_KB.projects).some((p) =>
          tokens.includes(p.id) || p.aliases.some((a) => norm.includes(a))
        );
        if (matchedSkill && !mentionsProjectName && (/\b(highlight|focus|select|locate|spotlight|pinpoint)\b/.test(norm) || mentionsUniverse)) {
          const res = global.SkillUniverseAPI.highlightSkill(matchedSkill.id, { scroll: true, openUniverse: true });
          if (res?.ok) {
            const projActions = (matchedSkill.projects || [])
              .map((pid) => PORTFOLIO_KB.projects[pid])
              .filter(Boolean)
              .map((p) => ({
                label: `Open ${p.title} Details`,
                icon: 'fa-solid fa-circle-info',
                kind: 'projectDetail',
                projectId: p.id,
              }));
            return {
              ok: true,
              topic: 'skills',
              entity: matchedSkill.id,
              shouldMinimizeMobile: true,
              paragraphs: [
                `Highlighted **${res.skill.name}** (${res.skill.categoryLabel}) in **Skill Universe** and opened its info panel.`,
                matchedSkill.detail,
              ],
              actions: [...projActions, ACTION_PILLS.projects],
            };
          }
        }
      }

      // Filter technologies by category
      const isFilterIntent =
        /\b(filter|show|display|view|only)\b/.test(norm) &&
        !/\b(theme|mode|project|projects|certificate|certificates)\b/.test(norm);
      if (isFilterIntent) {
        const categoryPatterns = [
          { id: 'programming', re: /\b(programming|programming languages?|coding languages?)\b/ },
          { id: 'frontend', re: /\b(frontend|front end|ui skills?)\b/ },
          { id: 'backend', re: /\b(backend|back end|server)\b/ },
          { id: 'databases', re: /\b(database|databases|db|storage)\b/ },
          { id: 'tools', re: /\b(development tools?|dev tools?|tools?)\b/ },
          { id: 'other', re: /\b(security( & concepts)?|web security|cybersecurity concepts?)\b/ },
          { id: 'all', re: /\b(all skills?|all stack|all technologies|clear filter|reset filter)\b/ },
        ];
        const catMatch = categoryPatterns.find((c) => c.re.test(norm));
        if (catMatch) {
          const res = global.SkillUniverseAPI.filterByCategory(catMatch.id, { scroll: true });
          if (res?.ok) {
            return {
              ok: true,
              topic: 'skills',
              entity: null,
              shouldMinimizeMobile: true,
              paragraphs: [
                `Filtered **Skill Universe** to **${res.categoryLabel}** (${res.count} ${res.count === 1 ? 'technology' : 'technologies'}).`,
              ],
              bullets: res.skills.length > 0 ? [`Matching Stack: ${res.skills.join(', ')}`] : undefined,
              actions: [ACTION_PILLS.skills],
            };
          }
        }
      }

      // Switch Skill Universe view mode or open Skill Universe directly
      if (/\b(open|show|switch|go to|scroll to|navigate to|view)\b/.test(norm) && /\b(skill universe|classic view|universe view)\b/.test(norm)) {
        const targetView = /\bclassic\b/.test(norm) ? 'classic' : 'universe';
        const res = global.SkillUniverseAPI.openSection({ view: targetView, scroll: true });
        if (res?.ok) {
          return {
            ok: true,
            topic: 'skills',
            entity: null,
            shouldMinimizeMobile: true,
            paragraphs: [
              `Opened **Skill Universe** in **${targetView === 'classic' ? 'Classic View' : 'Universe View'}**.`,
            ],
          };
        }
      }
    }

    // 6. Navigation commands to verified section anchors
    if (/\b(go to|scroll to|navigate to|jump to|take me to|show section|visit section|open section|show me the|open)\b/.test(norm)) {
      const sectionTargets = [
        { keys: ['home', 'top', 'hero'], selector: '#home', label: 'Home' },
        { keys: ['about'], selector: '#about', label: 'About' },
        { keys: ['skills', 'skill universe', 'stack', 'technologies'], selector: '#skills', label: 'Skill Universe' },
        { keys: ['projects', 'work', 'carousel'], selector: '#projects', label: 'Projects' },
        { keys: ['experience', 'internship'], selector: '#experience', label: 'Experience' },
        { keys: ['education', 'roadmap', 'academic'], selector: '#education', label: 'Education' },
        { keys: ['certifications', 'certificates', 'credentials'], selector: '#certifications', label: 'Certifications' },
        { keys: ['contact', 'message', 'email form'], selector: '#contact', label: 'Contact', focusId: 'firstName' },
      ];
      for (const sec of sectionTargets) {
        if (sec.keys.some((k) => norm.includes(k))) {
          const targetEl = document.querySelector(sec.selector);
          if (!targetEl) {
            return { ok: false, topic: 'action', paragraphs: [`Section "${sec.label}" was not found on this page.`] };
          }
          const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
            document.documentElement.getAttribute('data-animations') === 'off';
          targetEl.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
          if (sec.focusId) {
            window.setTimeout(() => document.getElementById(sec.focusId)?.focus({ preventScroll: true }), reduced ? 20 : 280);
          }
          return {
            ok: true,
            topic: 'action',
            paragraphs: [`Scrolled to the **${sec.label}** section.`],
          };
        }
      }
    }

    // 7. Verified External Links
    if (/\b(open|visit|go to)\b/.test(norm) && /\b(github|linkedin)\b/.test(norm)) {
      const isGh = tokens.includes('github');
      const url = isGh ? PORTFOLIO_KB.links.github : PORTFOLIO_KB.links.linkedin;
      const name = isGh ? 'GitHub' : 'LinkedIn';
      const action = isGh ? ACTION_PILLS.github : ACTION_PILLS.linkedin;
      const opened = window.open(url, '_blank', 'noopener,noreferrer');
      return {
        ok: true,
        topic: 'contact',
        paragraphs: [
          opened
            ? `Opened Vishwas J's verified **${name}** profile in a new tab.`
            : `Your browser blocked the automatic popup for **${name}**. Use the verified link button below to open it safely:`,
        ],
        actions: [action],
      };
    }

    return null;
  }

  /* ==========================================================================
     ENGINE A: PORTFOLIO QUERY RESOLVER
     ========================================================================== */
  function buildProjectReply(project, focus = 'full') {
    const actions = [
      { label: `Open ${project.title} Details`, icon: 'fa-solid fa-circle-info', kind: 'projectDetail', projectId: project.id },
      { label: 'Live Demo', icon: 'fa-solid fa-arrow-up-right-from-square', kind: 'external', href: project.demoUrl },
      { label: 'GitHub', icon: 'fa-brands fa-github', kind: 'external', href: project.githubUrl },
      ACTION_PILLS.projects,
    ];

    if (focus === 'more') {
      return {
        topic: 'project',
        entity: project.id,
        paragraphs: [
          `**${project.title}** (${project.category}):`,
          project.details,
          project.moreDetails,
        ],
        bullets: [`Portfolio Stack Tags: ${project.tags.join(', ')}`],
        actions,
        followUps: [`What technologies does ${project.title} use?`, 'What other projects has he developed?'],
      };
    }

    if (focus === 'tech') {
      return {
        topic: 'project',
        entity: project.id,
        paragraphs: [
          `**${project.title}** (${project.category}) uses **${project.tags.join(', ')}** on the portfolio.`,
          project.moreDetails,
        ],
        actions,
        followUps: ['Open Recruiter Mode', 'What certifications does he have?'],
      };
    }

    return {
      topic: 'project',
      entity: project.id,
      paragraphs: [`**${project.title}** — ${project.category}:`, project.summary, project.details],
      bullets: [`Portfolio Tech Tags: ${project.tags.join(', ')}`],
      actions,
      followUps: ['Tell me more about that project', 'What programming languages does he know?'],
    };
  }

  function queryPortfolioEngine(rawInput, memory) {
    const q = correctTokens(normalizeText(rawInput));
    const { hasAny, tokens, joined, raw } = q;

    // 1. Contextual follow-ups ("Tell me more about that project", "What tech stack does it use?")
    const followUpMarkers = /\b(it|its|that|this|more|elaborate|details|stack|tech|demo|github|source)\b/.test(joined);
    if (memory.lastTopic === 'project' && memory.lastEntity && PORTFOLIO_KB.projects[memory.lastEntity]) {
      const targetProj = PORTFOLIO_KB.projects[memory.lastEntity];
      const namesAnotherProj = Object.values(PORTFOLIO_KB.projects).some(
        (p) => p.id !== targetProj.id && (tokens.includes(p.id) || hasAny(p.aliases))
      );
      if (!namesAnotherProj && followUpMarkers && !hasAny(['all', 'other', 'skills', 'education', 'resume'])) {
        if (hasAny(['tech', 'stack', 'language', 'languages', 'tools', 'built'])) {
          return buildProjectReply(targetProj, 'tech');
        }
        return buildProjectReply(targetProj, 'more');
      }
    }

    if (memory.lastTopic === 'education' && hasAny(['cgpa', 'gpa', 'percentage', 'score', 'marks'])) {
      return {
        topic: 'education',
        entity: 'bca',
        paragraphs: [
          'Vishwas J\'s BCA degree (2024–2027) at Dr. B.B. Hegde First Grade College, Kundapura is currently in progress, so a final BCA CGPA or percentage is not listed.',
          'Completed academic results listed: **PUC: 90.3%** (2022–2024) and **SSLC: 78.88%** (2022).',
        ],
        actions: [ACTION_PILLS.education, ACTION_PILLS.resume],
      };
    }

    if (memory.lastTopic === 'certifications' && hasAny(['python', 'ibm', 'infosys', 'nptel', 'swayam', 'cloud', 'issuer'])) {
      return {
        topic: 'certifications',
        entity: null,
        paragraphs: ['Issuers for Vishwas J\'s 4 completed certifications:'],
        bullets: PORTFOLIO_KB.certifications.map((c) => `${c.title} — ${c.issuer} (${c.status})`),
        actions: [ACTION_PILLS.certifications, ACTION_PILLS.recruiter],
      };
    }

    // 2. Named Project Query
    for (const proj of Object.values(PORTFOLIO_KB.projects)) {
      if (tokens.includes(proj.id) || hasAny(proj.aliases)) {
        const focus = hasAny(['more', 'elaborate', 'detail', 'details'])
          ? 'more'
          : hasAny(['tech', 'stack', 'languages'])
          ? 'tech'
          : 'full';
        return buildProjectReply(proj, focus);
      }
    }

    // 3. Explicit unavailable personal/hiring details
    if (hasAny(['salary', 'ctc', 'stipend', 'compensation', 'notice', 'married', 'birthday', 'dob', 'age', 'visa', 'relocate', 'available', 'availability', 'hobbies', 'hobby'])) {
      return {
        topic: 'unavailable',
        entity: null,
        paragraphs: [
          'That detail is not listed in Vishwas J\'s portfolio.',
          'His portfolio notes that he is a third-year BCA student open to software development internships, web projects, and technical collaborations. You can reach him directly for role-specific questions.',
        ],
        actions: [ACTION_PILLS.contact, ACTION_PILLS.resume],
      };
    }

    // 4. Internship Suitability / Hiring Fit
    if (
      hasAny(['suitable', 'fit', 'strong', 'recommend', 'hire', 'candidate', 'qualify']) &&
      hasAny(['web', 'frontend', 'fullstack', 'software', 'cybersecurity', 'internship', 'intern', 'role', 'developer', 'job'])
    ) {
      return {
        topic: 'suitability',
        entity: null,
        paragraphs: ['Based strictly on verified portfolio details, here is Vishwas J\'s fit for a web/software development internship:'],
        bullets: [
          'Experience: Web Developer Intern at InAmigos Foundation (IAF), building accessible responsive UIs with HTML, CSS, and vanilla JavaScript.',
          'Projects: AdaptIQ (collaborative web learning platform + Firebase setup), Tech Manthan 6.0, Quiz Master, and CyberOptimus (Python & SQL security tool).',
          'Credentials & Education: Currently pursuing BCA (2024–2027), alongside IBM SkillsBuild AI & Professional Skills, Infosys Cloud Computing, and SWAYAM NPTEL Python for Data Science.',
        ],
        actions: [ACTION_PILLS.recruiter, ACTION_PILLS.resume, ACTION_PILLS.projects, ACTION_PILLS.contact],
      };
    }

    // 5. General technical concept guard: do NOT hijack "Write a simple Python program" or "Explain Python classes and objects"
    const isGeneralCodingOrConcept =
      /\b(write|create|generate|code|program|script|snippet|example|tutorial|classes|objects|object oriented|oop|inheritance|polymorphism|recursion|algorithm|sorting|loop|loops)\b/.test(joined) &&
      !hasAny(['vishwas', 'his', 'he', 'portfolio', 'cyberoptimus', 'adaptiq', 'techmanthan', 'quizmaster', 'know', 'resume', 'certificate', 'certification']);

    if (isGeneralCodingOrConcept) {
      return null; // Let Router pass this to Advanced AI (or Instant prompt offering Advanced AI)
    }

    // 6. Specific technology inquiry ("Does he know Python?", "Which projects use Flask?", "Does he know Rust?")
    const askedPortfolioSkill = PORTFOLIO_KB.skills.portfolio.find((s) =>
      s.aliases.some((alias) => tokens.includes(alias) || (alias.includes(' ') && joined.includes(alias)))
    );
    const askedUnlisted = PORTFOLIO_KB.skills.unlistedCommonTech.find((t) => tokens.includes(t) || new RegExp(`(^|\\s)${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\s|$)`).test(raw));

    const asksProjectsForSkill =
      askedPortfolioSkill &&
      hasAny(['project', 'projects', 'built', 'used', 'using', 'applied', 'where', 'which']);

    if (asksProjectsForSkill) {
      const linked = (askedPortfolioSkill.projects || [])
        .map((pid) => PORTFOLIO_KB.projects[pid])
        .filter(Boolean);
      const projActions = linked.map((p) => ({
        label: `Open ${p.title} Details`,
        icon: 'fa-solid fa-circle-info',
        kind: 'projectDetail',
        projectId: p.id,
      }));
      return {
        topic: 'skills',
        entity: askedPortfolioSkill.id,
        paragraphs: [
          linked.length > 0
            ? `**${askedPortfolioSkill.name}** (${askedPortfolioSkill.category}) is linked to **${linked.map((p) => p.title).join(', ')}**:`
            : `**${askedPortfolioSkill.name}** (${askedPortfolioSkill.category}) has no standalone featured project card linked yet.`,
          askedPortfolioSkill.detail,
        ],
        actions: [
          {
            label: `Highlight ${askedPortfolioSkill.name} in Universe`,
            icon: 'fa-solid fa-diagram-project',
            kind: 'highlightSkill',
            skillId: askedPortfolioSkill.id,
          },
          ...projActions,
        ],
        followUps: [`Highlight ${askedPortfolioSkill.name}`, 'Show all technical skills'],
      };
    }

    const looksLikeSkillPossession =
      hasAny(['vishwas', 'he', 'his', 'know', 'does', 'can', 'skill', 'skills', 'experience', 'used', 'familiar', 'explain', 'tell']) ||
      tokens.length <= 2;

    if (askedPortfolioSkill && looksLikeSkillPossession && !hasAny(['certifications', 'certification', 'resume'])) {
      const linked = (askedPortfolioSkill.projects || [])
        .map((pid) => PORTFOLIO_KB.projects[pid])
        .filter(Boolean);
      const projActions = linked.slice(0, 2).map((p) => ({
        label: `Open ${p.title} Details`,
        icon: 'fa-solid fa-circle-info',
        kind: 'projectDetail',
        projectId: p.id,
      }));
      return {
        topic: 'skills',
        entity: askedPortfolioSkill.id,
        paragraphs: [
          `Yes — **${askedPortfolioSkill.name}** (${askedPortfolioSkill.category}) is in Vishwas J's Skill Universe.`,
          askedPortfolioSkill.detail,
        ],
        bullets: linked.length > 0 ? [`Connected Projects: ${linked.map((p) => p.title).join(', ')}`] : undefined,
        actions: [
          {
            label: `Highlight ${askedPortfolioSkill.name} in Universe`,
            icon: 'fa-solid fa-diagram-project',
            kind: 'highlightSkill',
            skillId: askedPortfolioSkill.id,
          },
          ...projActions,
        ],
        followUps: ['What programming languages does he know?', 'Filter Databases in Skill Universe'],
      };
    }

    if (askedUnlisted && looksLikeSkillPossession && !hasAny(['projects', 'education', 'resume'])) {
      return {
        topic: 'skills',
        entity: null,
        paragraphs: [
          `**${askedUnlisted.toUpperCase()}** is not listed in Vishwas J's current portfolio or resume.`,
          'His Skill Universe covers Python, Java, JavaScript, SQL, HTML5, CSS3, Responsive UI, Flask, SQLite, Firebase, Git, GitHub, VS Code, and Web Security.',
        ],
        actions: [ACTION_PILLS.skills, ACTION_PILLS.resume],
      };
    }

    // 7. Resume & Recruiter Brief overview
    if (hasAny(['resume', 'cv', 'recruiter', 'brief', 'pdf'])) {
      return {
        topic: 'resume',
        entity: null,
        paragraphs: [
          'You can download Vishwas J\'s resume PDF (`Vishwas_J_Resume.pdf`) or open Recruiter Mode for a printer-friendly summary of his experience, projects, education, and certifications.',
        ],
        actions: [ACTION_PILLS.resume, ACTION_PILLS.recruiter],
      };
    }

    // 8. Certifications
    if (hasAny(['certification', 'certifications', 'certificate', 'certificates', 'credential', 'credentials', 'ibm', 'infosys', 'nptel', 'swayam', 'lifelong'])) {
      return {
        topic: 'certifications',
        entity: null,
        paragraphs: ['Vishwas J lists 4 completed certifications with full-screen previews in his portfolio:'],
        bullets: PORTFOLIO_KB.certifications.map((c) => `${c.title} — ${c.issuer} (${c.status})`),
        actions: [ACTION_PILLS.certifications, ACTION_PILLS.recruiter],
        followUps: ['Open Recruiter Mode', 'What programming languages does he know?'],
      };
    }

    // 9. Experience / Internship
    if (hasAny(['experience', 'internship', 'intern', 'inamigos', 'iaf', 'company']) && !hasAny(['project', 'projects'])) {
      const exp = PORTFOLIO_KB.experience[0];
      return {
        topic: 'experience',
        entity: 'inamigos',
        paragraphs: [`**${exp.role}** at ${exp.organization} (${exp.period} • ${exp.location}):`, exp.summary],
        bullets: [`Applied Technologies: ${exp.tech.join(', ')}`],
        actions: [ACTION_PILLS.experience, ACTION_PILLS.recruiter, ACTION_PILLS.resume],
      };
    }

    // 10. Education
    if (hasAny(['education', 'educational', 'qualification', 'qualifications', 'academic', 'college', 'school', 'degree', 'study', 'studying', 'bca', 'puc', 'sslc', 'percentage', 'marks', 'score', 'cgpa', 'gpa'])) {
      const paragraphs = ['Vishwas J\'s educational qualifications (latest to earliest):'];
      if (hasAny(['cgpa', 'gpa'])) {
        paragraphs.push('Note: BCA CGPA/percentage is not listed yet because the degree (2024–2027) is currently pursuing.');
      }
      return {
        topic: 'education',
        entity: 'bca',
        paragraphs,
        bullets: PORTFOLIO_KB.education.map((e) => `${e.degree} (${e.period}) — ${e.status} • ${e.institution}`),
        actions: [ACTION_PILLS.education, ACTION_PILLS.recruiter],
        followUps: ['What certifications does he have?', 'What projects has he built?'],
      };
    }

    // 11. All Projects overview
    if (hasAny(['project', 'projects', 'built', 'developed', 'made', 'apps', 'websites']) && (hasAny(['vishwas', 'he', 'his', 'portfolio', 'what', 'which', 'show', 'list']) || tokens.length <= 3)) {
      return {
        topic: 'projects',
        entity: null,
        paragraphs: ['Vishwas J showcases 4 featured projects on this portfolio:'],
        bullets: [
          'AdaptIQ — Adaptive web learning platform with quiz assessments (HTML, CSS, JavaScript, Firebase Setup).',
          'CyberOptimus — AI-assisted cybersecurity platform for website security checks, phishing indicators & file inspection (Python, SQL, Web Security).',
          'Tech Manthan (6.0) — College technical fest website with events, schedules & registration (HTML, CSS, JavaScript, Responsive UI).',
          'Quiz Master — Interactive web quiz application (HTML, CSS, JavaScript).',
        ],
        actions: [ACTION_PILLS.projects, ACTION_PILLS.github, ACTION_PILLS.recruiter],
        followUps: ['Explain CyberOptimus', 'Tell me about AdaptIQ'],
      };
    }

    // 12. Technical Stack / Programming Languages / Category overview
    if (hasAny(['skill', 'skills', 'universe', 'stack', 'technology', 'technologies', 'programming', 'languages', 'language', 'tools', 'frontend', 'backend', 'databases', 'database']) && hasAny(['vishwas', 'he', 'his', 'know', 'work', 'what', 'which', 'portfolio', 'use', 'uses', 'show', 'list'])) {
      return {
        topic: 'skills',
        entity: null,
        paragraphs: ['Vishwas J organizes 14 verified technologies across 6 categories in **Skill Universe**:'],
        bullets: [
          'Programming Languages: Python, Java, JavaScript, SQL',
          'Frontend Development: HTML5, CSS3, Responsive UI',
          'Backend Development: Flask',
          'Databases: SQLite, Firebase',
          'Development Tools: Git, GitHub, VS Code',
          'Security & Concepts: Web Security',
        ],
        actions: [
          { label: 'Open Skill Universe', icon: 'fa-solid fa-diagram-project', kind: 'openSkillUniverse', view: 'universe' },
          { label: 'Filter Databases', icon: 'fa-solid fa-database', kind: 'filterSkillCategory', categoryId: 'databases' },
          ACTION_PILLS.projects,
        ],
        followUps: ['Highlight Flask in Skill Universe', 'Which projects use Python?', 'Does he know Java?'],
      };
    }

    // 13. Contact / GitHub / LinkedIn
    if (hasAny(['contact', 'email', 'mail', 'reach', 'linkedin', 'github', 'connect', 'collaborate'])) {
      return {
        topic: 'contact',
        entity: null,
        paragraphs: [
          `You can email Vishwas J at **${PORTFOLIO_KB.links.email}** or use the Contact section form (open to software development internships and collaborations).`,
          `Location: ${PORTFOLIO_KB.identity.location}.`,
        ],
        actions: [ACTION_PILLS.contact, ACTION_PILLS.linkedin, ACTION_PILLS.github],
      };
    }

    // 14. About / Identity
    if (hasAny(['who', 'vishwas', 'about', 'yourself', 'himself', 'intro', 'introduction', 'background', 'location', 'kundapura', 'interest', 'interests', 'objective']) && !hasAny(['gedion'])) {
      const id = PORTFOLIO_KB.identity;
      return {
        topic: 'about',
        entity: null,
        paragraphs: [
          `**${id.name}** is an ${id.headline} based in ${id.location}.`,
          id.intro,
          `Interests & Focus: ${id.careerInterests}`,
        ],
        actions: [ACTION_PILLS.recruiter, ACTION_PILLS.projects, ACTION_PILLS.resume],
        followUps: ['What is his education?', 'What programming languages does he know?'],
      };
    }

    return null;
  }

  /* ==========================================================================
     INTELLIGENT REQUEST ROUTER
     ========================================================================== */
  async function routeRequest(userText, context) {
    const trimmed = String(userText || '').trim();
    const norm = normalizeText(trimmed);
    const tokens = norm.split(' ');

    // 1. Conversational identity / greeting / thanks
    if (tokens.length <= 3 && /^(hi|hello|hey|namaste|hola|greetings)\b/.test(norm)) {
      return {
        route: 'local',
        engineLabel: 'GEDION Instant',
        topic: 'greeting',
        paragraphs: [
          'Hello! I\'m GEDION — Vishwas\'s personal digital assistant.',
          'Ask about his skills, projects, education, certifications, request a calculation (`125 * 48`), switch website themes, or enable **Advanced AI mode** for local generative coding and general Q&A.',
        ],
        actions: [ACTION_PILLS.projects, ACTION_PILLS.recruiter, ACTION_PILLS.enableAdvanced],
      };
    }

    if (tokens.length <= 4 && /\b(thanks|thank you|thx|helpful|awesome|cool)\b/.test(norm)) {
      return {
        route: 'local',
        engineLabel: 'GEDION Instant',
        topic: context.memory.lastTopic || 'greeting',
        entity: context.memory.lastEntity || null,
        paragraphs: ['You\'re welcome! Ask anytime if you\'d like to explore another section, run a calculation, or switch themes.'],
        actions: [ACTION_PILLS.recruiter, ACTION_PILLS.contact],
      };
    }

    if (/\b(who are you|what is gedion|who is gedion|how do you work|your memory|are you training)\b/.test(norm)) {
      return {
        route: 'local',
        engineLabel: 'GEDION Instant',
        topic: 'meta',
        paragraphs: [
          'I am **GEDION** (*Intelligence Beyond Code*), Vishwas J\'s hybrid digital assistant with three engines:',
          '- **Portfolio Knowledge Engine:** Grounded in Vishwas J\'s verified website and resume facts.\n- **Logic & Action Engine:** Safe arithmetic/unit conversions, local time, and allowlisted website navigation & theme controls.\n- **Advanced AI Engine:** Optional in-browser WebLLM model (`Qwen2.5-0.5B-Instruct` via WebGPU) loaded only with your permission.',
          'Conversation history stays strictly on your device and is never used for model training or transmitted externally.',
        ],
        actions: [ACTION_PILLS.enableAdvanced, ACTION_PILLS.recruiter],
      };
    }

    // 2. Deterministic Allowlisted Actions (Theme switch, Navigation, Recruiter, Resume, Project Dialog)
    const actionRes = await executeAllowlistedCommand(trimmed);
    if (actionRes) {
      return {
        route: 'action',
        engineLabel: 'Logic & Action Engine',
        ...actionRes,
      };
    }

    // 3. Deterministic Safe Math / Unit Conversion / Date & Time
    const mathRes = safeEvaluateMath(trimmed);
    if (mathRes) {
      if (!mathRes.ok) {
        return {
          route: 'logic',
          engineLabel: 'Logic Engine',
          topic: 'math',
          paragraphs: [`Calculation error: ${mathRes.error}`],
        };
      }
      return {
        route: 'logic',
        engineLabel: 'Logic Engine',
        topic: 'math',
        paragraphs: [`Result: **${mathRes.result}**`],
        bullets: [`Evaluated safely: \`${mathRes.expression} = ${mathRes.result}\``],
      };
    }

    const unitRes = evaluateUnitConversion(trimmed);
    if (unitRes) {
      return {
        route: 'logic',
        engineLabel: 'Logic Engine',
        topic: 'unit',
        paragraphs: [`**${unitRes.source}** equals **${unitRes.target}**.`],
      };
    }

    const dateRes = evaluateDateTime(trimmed);
    if (dateRes) {
      return {
        route: 'logic',
        engineLabel: 'Logic Engine',
        topic: 'datetime',
        ...dateRes,
      };
    }

    // 4. Verified Portfolio Knowledge Engine (plus follow-up resolution)
    const kbRes = queryPortfolioEngine(trimmed, context.memory);
    if (kbRes) {
      return {
        route: 'portfolio',
        engineLabel: 'Portfolio Knowledge Engine',
        ...kbRes,
      };
    }

    // 5. General Knowledge / Coding / Unmatched Open Prompts -> Route to Advanced AI if enabled
    if (context.mode === 'advanced' && context.llmReady) {
      return {
        route: 'llm',
        engineLabel: 'GEDION Advanced (WebLLM)',
        query: trimmed,
      };
    }

    // 6. Instant Mode Honest Limitation + Offer Advanced Mode
    return {
      route: 'needs-advanced',
      engineLabel: 'GEDION Instant',
      topic: context.memory.lastTopic,
      entity: context.memory.lastEntity,
      paragraphs: [
        'That looks like a general knowledge, coding, or open-ended question beyond deterministic math and Vishwas J\'s verified portfolio facts.',
        'Right now I am running in **GEDION Instant** mode without a loaded generative model. Enable **Advanced AI mode** below to run a compact quantized instruction model locally on your WebGPU device for programming help, code generation, and general explanations.',
      ],
      actions: [ACTION_PILLS.enableAdvanced, ACTION_PILLS.projects, ACTION_PILLS.recruiter],
    };
  }

  /* ==========================================================================
     GROUNDED SYSTEM PROMPT BUILDER FOR OPTIONAL LOCAL WEBLLM
     ========================================================================== */
  function buildLlmSystemPrompt() {
    return [
      'You are GEDION ("Intelligence Beyond Code"), Vishwas J\'s helpful personal digital assistant running locally in the user\'s browser.',
      'Be accurate, concise, clear, and polite. Format code with fenced Markdown code blocks (e.g., ```python).',
      'If asked about Vishwas J, ONLY state these verified facts and NEVER invent details, jobs, grades, or projects:',
      '- Name: Vishwas J, Location: Kundapura, Karnataka, India.',
      '- Role: Third-year BCA student (2024-2027) at Dr. B.B. Hegde First Grade College, Kundapura. PUC: 90.3% (SV Pre-University College, Gangolli). SSLC: 78.88% (Stella Maris English Medium School, Gangolli).',
      '- Experience: Web Developer Intern at InAmigos Foundation (IAF), Aug 2026 - Present (Remote / India).',
      '- Skills in Skill Universe: Programming Languages (Python, Java, JavaScript, SQL), Frontend Development (HTML5, CSS3, Responsive UI), Backend Development (Flask), Databases (SQLite, Firebase), Development Tools (Git, GitHub, VS Code), Security & Concepts (Web Security).',
      '- Projects: AdaptIQ (HTML5, CSS3, JavaScript, Responsive UI, Firebase, Git, GitHub), CyberOptimus (Python, Flask, SQL, SQLite, Web Security, HTML5, CSS3, JavaScript), Tech Manthan 6.0 (HTML5, CSS3, JavaScript, Responsive UI, Firebase, Git, GitHub), Quiz Master (HTML5, CSS3, JavaScript, Responsive UI, Git, GitHub).',
      '- Certifications: AI Fundamentals (IBM SkillsBuild), Introduction to Cloud Computing (Infosys Springboard), Python for Data Science (SWAYAM NPTEL), Lifelong Professional Skills (IBM SkillsBuild).',
      '- Contact: vishwaspoojary140@gmail.com | GitHub: github.com/VishwasPoojary | Resume: assets/vishwas_resume.pdf.',
      'If a requested fact about Vishwas J is not listed above, say it is not listed in his portfolio.',
    ].join('\n');
  }

  global.GedionEngines = Object.freeze({
    PORTFOLIO_KB,
    ACTION_PILLS,
    safeEvaluateMath,
    evaluateUnitConversion,
    executeAllowlistedCommand,
    routeRequest,
    buildLlmSystemPrompt,
  });
})(window);
