export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  status: 'Completed' | 'Ongoing' | 'Concept & UI/UX' | 'In Documentation';
  description: string;
  implementedFeatures: string[];
  plannedFeatures?: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  previewVideo?: string;
  /**
   * Drop actual project screenshots into `public/screenshots/<project-id>/`
   * and list them here. The first entry is used as the cover image.
   */
  screenshots: ProjectScreenshot[];
  screenshotNote: string;
}

export interface SkillCategory {
  title: string;
  iconName: 'code' | 'globe' | 'database' | 'cpu' | 'brain' | 'wrench';
  skills: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  details?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  focus: string;
  issuedDate?: string;
  credentialId?: string;
  imageSrc?: string;
  pdfSrc?: string;
}

export const PERSONAL_INFO = {
  name: 'Ashutosh Pandey',
  firstName: 'Ashutosh',
  roleHeadline: 'AI / ML & SOFTWARE ENGINEER',
  degree: 'B.Tech in Computer Science Engineering (Artificial Intelligence & Machine Learning)',
  college: 'Lakshmi Narain College of Technology (LNCT), Bhopal – Main Campus',
  graduationYear: '2028',
  semester: '5th Semester',
  cgpa: '8.32',
  email: 'ashutoshpandey835797@gmail.com',
  github: 'https://github.com/jay5767/',
  githubHandle: 'jay5767',
  leetcode: 'https://leetcode.com/u/jaypandey2025/',
  leetcodeHandle: 'jaypandey2025',
  gfg: 'https://www.geeksforgeeks.org/profile/ashutoshpandey0905',
  gfgHandle: 'ashutoshpandey0905',
  linkedin: 'https://www.linkedin.com/in/ashutosh-pandey-482924451/',
  linkedinHandle: 'ashutosh-pandey-482924451',
  /**
   * Set to a valid file path in `public/` (e.g. '/Ashutosh_Pandey_Resume.pdf')
   * when a resume PDF is supplied. When null, no resume download button is rendered.
   */
  resumeUrl: '/Ashutosh_Pandey_Resume.pdf' as string | null,
};

export const ABOUT_TEXT = {
  intro:
    'I am a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning at LNCT Bhopal (Class of 2028). I focus on software engineering, AI/ML, Generative AI, and Python backend development—building practical applications that solve real-world problems.',
  approach:
    'In problem-solving and Data Structures & Algorithms (with Java as my primary DSA language), I prioritize understanding the core intuition, dry runs, time complexity, and clean implementation rather than memorizing solutions.',
  interests: [
    'Artificial Intelligence & Machine Learning',
    'Generative AI & AI-Powered Applications',
    'Software Engineering & Problem Solving',
    'Data Structures & Algorithms (Java)',
    'Python & Backend Development',
    'Building Practical Real-World Systems',
  ],
  softSkills: [
    'Problem Solving',
    'Time Management',
    'Quick Learning',
    'Adaptability',
    'Communication',
    'Logical Thinking',
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Lakshmi Narain College of Technology (LNCT), Bhopal – Main Campus',
    degree: 'B.Tech in Computer Science Engineering (Artificial Intelligence & Machine Learning)',
    period: '2024 – 2028 · 5th Semester',
    scoreLabel: 'Latest CGPA',
    scoreValue: '8.32',
    details: 'Core focus on AI/ML, Data Structures & Algorithms, OOP, DBMS, and Operating Systems.',
  },
  {
    institution: 'Kendriya Vidyalaya, Dhana',
    degree: 'Senior Secondary (Class XII)',
    period: 'Higher Secondary Education',
    scoreLabel: 'Score',
    scoreValue: '83.8%',
  },
  {
    institution: 'Kendriya Vidyalaya, Dhana',
    degree: 'Secondary School (Class X)',
    period: 'Secondary Education',
    scoreLabel: 'Score',
    scoreValue: '77.2%',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming Languages',
    iconName: 'code',
    skills: ['Java (Primary for DSA)', 'Python'],
  },
  {
    title: 'AI / Machine Learning',
    iconName: 'brain',
    skills: ['Machine Learning', 'Natural Language Processing (NLP)', 'Artificial Intelligence Concepts'],
  },
  {
    title: 'CS Fundamentals',
    iconName: 'cpu',
    skills: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming (OOP)',
      'Database Management Systems (DBMS)',
      'Operating Systems',
    ],
  },
  {
    title: 'Database',
    iconName: 'database',
    skills: ['SQL', 'MySQL'],
  },
  {
    title: 'Web Technologies',
    iconName: 'globe',
    skills: ['HTML', 'CSS'],
  },
  {
    title: 'Tools & Platforms',
    iconName: 'wrench',
    skills: ['IntelliJ IDEA', 'GitHub', 'Figma', 'Cisco Packet Tracer'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-classroom-attendance',
    title: 'Multimodal Attendance & Engagement Agent',
    subtitle: 'Offline AI Classroom Attendance, Proctoring & Engagement System',
    category: 'AI / Computer Vision & Multimodal',
    status: 'Completed',
    description:
      'An edge-native, privacy-preserving AI classroom assistant that automates sustained attendance and evaluates real-time multimodal engagement without storing raw video or audio on disk.',
    implementedFeatures: [
      'Sustained presence engine (marks PRESENT at ≥70% frames over a 60s rolling window)',
      '5-sample biometric enrollment wizard with blur, lighting & face-size quality checks',
      'Multimodal engagement scoring across attention, movement, inactivity & audio signals',
      'Context-aware AI teaching suggestions via local Ollama (llama3.1:8b / phi3) + rule fallback',
      'One-click CSV attendance register exports and printable HTML/PDF reports',
      '100% offline processing with 512-d averaged face embeddings',
    ],
    techStack: ['Python', 'OpenCV', 'MediaPipe', 'InsightFace', 'ONNX Runtime', 'Flask', 'Streamlit', 'Ollama'],
    liveUrl: 'https://multimodal-attendence-agent-by-ashu.vercel.app/',
    previewVideo: '/videos/ai-classroom-attendance.webm',
    githubUrl: 'https://github.com/jay5767/multimodal-attendence-agent-by-AshutoshPandey',
    screenshots: [
      {
        src: '/screenshots/ai-classroom-attendance/cover.png',
        alt: 'Multimodal Attendance & Engagement Agent live interface',
        caption: 'Multimodal Attendance & Engagement Agent — Live Web Interface',
      },
    ],
    screenshotNote: 'Add additional screenshots to public/screenshots/ai-classroom-attendance/.',
  },
  {
    id: 'ragnarok',
    title: 'RAGNAROK – The Realm of Rivals',
    subtitle: 'Real-Time Multiplayer Party Games Platform',
    category: 'Full-Stack & Real-Time Web',
    status: 'Ongoing',
    description:
      'An instant multiplayer browser gaming platform with zero sign-up—share a 5-character room code or /r/CODE invite link to play 9 real-time party games across laptops and phones.',
    implementedFeatures: [
      '9 multiplayer & solo-ready games: Imposter, Word Chain, Stopwatch Challenge, Trivia Blitz, Guess the Logo, Emoji Decoder, Flag Frenzy, Spot the Difference, Higher or Lower',
      'Authoritative Socket.IO room engine with 5-character room codes & live invite links',
      'Light/dark themes, animated avatars/reactions, and game-specific rules & help views',
      'Validated JSON datasets, Vitest unit test suites, and Playwright E2E smoke tests',
    ],
    plannedFeatures: [
      'Voice chat and voice channels (planned)',
      'Expanded community and social features (ongoing)',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'Socket.IO', 'Vitest', 'Playwright'],
    liveUrl: 'https://ragnarok-jay.onrender.com/',
    previewVideo: '/videos/ragnarok.webm',
    githubUrl: 'https://github.com/jay5767/ragnarok-the-realm-of-rivals',
    screenshots: [
      {
        src: '/screenshots/ragnarok/cover.png',
        alt: 'RAGNAROK – The Realm of Rivals live multiplayer lobby',
        caption: 'RAGNAROK – The Realm of Rivals',
      },
    ],
    screenshotNote: 'Add additional screenshots to public/screenshots/ragnarok/.',
  },
  {
    id: 'omnivision-ai',
    title: 'OmniVision AI — MediaPipe Vision Studio',
    subtitle: 'Edge-Accelerated Multi-Task Computer Vision Web App',
    category: 'AI / Edge Computer Vision',
    status: 'Completed',
    description:
      'A 100% client-side, zero-latency computer vision studio powered by Google MediaPipe Tasks Vision supporting 8 real-time detection and landmarking pipelines in the browser.',
    implementedFeatures: [
      '8 vision tasks: Face Detector, Face Landmarker (478 3D mesh & 52 blendshapes), Gesture Recognizer, Hand Landmarker, Holistic Landmarker (540+ points), Image Classifier, Object Detector & Pose Landmarker',
      'Instant hardware acceleration toggle between GPU (WebGL) and CPU (WASM SIMD)',
      'Dual media pipeline supporting both Live Webcam mode and uploaded media',
      'Locally bundled WASM binaries and TFLite/Task models with CDN fallback',
    ],
    techStack: ['React 18', 'TypeScript', 'Tailwind CSS', 'MediaPipe Tasks Vision', 'WebGL / WASM'],
    liveUrl: 'https://vision-detection-studio.vercel.app',
    previewVideo: '/videos/omnivision-ai.webm',
    githubUrl: 'https://github.com/jay5767/vision-detection-studio',
    screenshots: [
      {
        src: '/screenshots/omnivision-ai/cover.png',
        alt: 'OmniVision AI — MediaPipe Multi-Task Vision Studio',
        caption: 'OmniVision AI — MediaPipe Vision Studio',
      },
    ],
    screenshotNote: 'Add additional screenshots to public/screenshots/omnivision-ai/.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Virtual Internship Program',
    issuer: 'ServiceNow · AICTE · SmartBridge',
    focus:
      'ServiceNow Administration Fundamentals, Agentic AI, Flows, Automated Test Framework (ATF), Reports, and CSA Exam Preparation.',
    issuedDate: 'October 01, 2026',
    credentialId: 'SNU2036356',
    imageSrc: '/certificates/servicenow.jpg',
  },
  {
    title: 'Apply AI: Analyze Customer Reviews',
    issuer: 'Cisco Networking Academy',
    focus:
      'Practical application of Artificial Intelligence and NLP concepts for analyzing customer reviews (offered via LNCT Group of College).',
    issuedDate: 'May 25, 2026',
    credentialId: '6390f3d3-b921-4599-ad61-111b16ba80c9',
    pdfSrc: '/certificates/cisco-apply-ai.pdf',
  },
  {
    title: 'Programming Fundamentals using Python - Part 1',
    issuer: 'Infosys Springboard',
    focus:
      'Core Python programming fundamentals, control flow, problem-solving logic, and structured scripting.',
    issuedDate: 'September 27, 2026',
    pdfSrc: '/certificates/infosys-python.pdf',
  },
  {
    title: 'Introduction to Modern AI',
    issuer: 'Cisco Networking Academy',
    focus:
      'Foundations of modern Artificial Intelligence concepts and applications (offered via LNCT Group of College).',
    issuedDate: 'May 25, 2026',
    credentialId: '50e8bc43-f414-4321-9001-ade84a859a62',
    pdfSrc: '/certificates/cisco-modern-ai.pdf',
  },
  {
    title: 'Cyber Security & AI/ML Training Program 2026',
    issuer: 'MPSeDC · Dept. of Science & Technology, Govt. of MP',
    focus:
      'Hands-on training program on Cyber Security and AI/ML conducted at Sant Shiromani Ravidas Global Skills Park (SSRGSP), Bhopal.',
    issuedDate: 'June 04–06, 2026',
    imageSrc: '/certificates/mpsedc-cyber-aiml.jpg',
  },
  {
    title: 'Data Analytics Essentials',
    issuer: 'Cisco',
    focus:
      'Data analysis foundations, data handling, and analytical interpretation.',
  },
];

export const CODING_PROFILES = [
  {
    name: 'GitHub',
    handle: '@jay5767',
    url: 'https://github.com/jay5767/',
    description: 'Source code, AI/ML experiments, and project repositories.',
  },
  {
    name: 'LeetCode',
    handle: 'jaypandey2025',
    url: 'https://leetcode.com/u/jaypandey2025/',
    description: 'Data Structures & Algorithms practice in Java with focus on intuition & complexity.',
  },
  {
    name: 'GeeksforGeeks',
    handle: 'ashutoshpandey0905',
    url: 'https://www.geeksforgeeks.org/profile/ashutoshpandey0905',
    description: 'DSA problem-solving, core CS fundamentals, and coding practice.',
  },
  {
    name: 'LinkedIn',
    handle: 'ashutosh-pandey-482924451',
    url: 'https://www.linkedin.com/in/ashutosh-pandey-482924451/',
    description: 'Academic milestones, certifications, and professional network.',
  },
];

export interface DsaTopicItem {
  topic: string;
  patterns: string[];
  complexityFocus: string;
}

export const LEETCODE_DATA = {
  username: 'jaypandey2025',
  profileUrl: 'https://leetcode.com/u/jaypandey2025/',
  primaryLanguage: 'Java',
  secondaryLanguage: 'Python',
  methodology: [
    {
      step: '01',
      title: 'Core Intuition',
      detail: 'Identify invariants, state transitions, and constraints before writing code.',
    },
    {
      step: '02',
      title: 'Manual Dry Run',
      detail: 'Trace edge cases (empty, single, duplicates, overflow) on paper first.',
    },
    {
      step: '03',
      title: 'Complexity Proof',
      detail: 'Verify optimal Time O(·) and Space O(·) trade-offs against constraints.',
    },
    {
      step: '04',
      title: 'Clean Java Code',
      detail: 'Write modular, readable solutions using standard Java Collections.',
    },
  ],
  topics: [
    {
      topic: 'Arrays, Two Pointers & Sliding Window',
      patterns: ['Prefix Sums', 'Kadane', 'Variable Window', 'Fast/Slow Pointers'],
      complexityFocus: 'O(n) time · O(1) space',
    },
    {
      topic: 'Binary Search & Sorting',
      patterns: ['Search on Answer', 'Rotated Arrays', 'Lower/Upper Bound'],
      complexityFocus: 'O(log n) · Monotonic predicates',
    },
    {
      topic: 'Recursion & Backtracking',
      patterns: ['Subsets / Permutations', 'Decision Trees', 'Pruning'],
      complexityFocus: 'State-space exploration',
    },
    {
      topic: 'Trees, Graphs & BFS / DFS',
      patterns: ['Traversals', 'LCA', 'Shortest Path', 'Topological Sort'],
      complexityFocus: 'O(V + E) graph modeling',
    },
    {
      topic: 'Stacks, Queues & Priority Queues',
      patterns: ['Monotonic Stack', 'Top-K Heaps', 'Sliding Window Max'],
      complexityFocus: 'O(n log k) · Amortized O(1)',
    },
    {
      topic: 'Dynamic Programming & Greedy',
      patterns: ['Memoization', '1D/2D Tabulation', 'Interval Scheduling'],
      complexityFocus: 'Optimal substructure',
    },
  ] as DsaTopicItem[],
};
