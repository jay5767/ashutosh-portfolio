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
  imageSrc?: string;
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
  linkedin: 'https://www.linkedin.com/in/ashutosh-pandey-482924451/',
  linkedinHandle: 'ashutosh-pandey-482924451',
  /**
   * Set to a valid file path in `public/` (e.g. '/Ashutosh_Pandey_Resume.pdf')
   * when a resume PDF is supplied. When null, no resume download button is rendered.
   */
  resumeUrl: null as string | null,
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
    title: 'AI-Based Classroom Attendance & Engagement System',
    subtitle: 'Multimodal Video Analytics & Automated Attendance',
    category: 'AI / Computer Vision',
    status: 'Completed',
    description:
      'An AI-powered classroom monitoring solution that processes recorded classroom videos offline to automate attendance and analyze student engagement with a privacy-conscious approach.',
    implementedFeatures: [
      'Face recognition-based attendance verification',
      'Sustained-presence verification across video timelines',
      'Timestamp-based attendance logs',
      'Head-pose estimation for attention tracking',
      'Movement and inactivity analysis',
      'Audio-based engagement signals',
      'Analytics dashboard for reviewing attendance & engagement',
      'Offline, privacy-preserving processing pipeline',
    ],
    techStack: ['Python', 'OpenCV', 'MediaPipe', 'InsightFace', 'ONNX Runtime', 'Flask', 'Streamlit'],
    githubUrl: 'https://github.com/jay5767/multimodal-attendence-agent-by-AshutoshPandey',
    screenshots: [],
    screenshotNote: 'Add screenshots to public/screenshots/ai-classroom-attendance/ to display the cover and gallery.',
  },
  {
    id: 'ragnarok',
    title: 'RAGNAROK – Multiplayer Gaming Platform',
    subtitle: 'Browser-Based Social & Multiplayer Party Games',
    category: 'Web & Multiplayer Platform',
    status: 'Ongoing',
    description:
      'A live browser-based multiplayer gaming platform built to bring friends together through interactive online games, community features, and responsive game interfaces.',
    implementedFeatures: [
      'Multiplayer browser games playable with friends',
      'Discover Games section with responsive navigation',
      'Interactive gaming interfaces',
      'Game-specific rules and help sections',
      'Community and group play foundations',
    ],
    plannedFeatures: [
      'Voice chat and voice channels (planned)',
      'Expanded social features (ongoing)',
    ],
    techStack: ['Browser Multiplayer', 'Interactive Web UI', 'Responsive Design'],
    liveUrl: 'https://ragnarok-jay.onrender.com/',
    githubUrl: 'https://github.com/jay5767/ragnarok-the-realm-of-rivals',
    screenshots: [],
    screenshotNote: 'Add screenshots to public/screenshots/ragnarok/ to showcase gameplay and lobby views.',
  },
  {
    id: 'dhartione',
    title: 'DhartiOne – Land Governance Management System',
    subtitle: 'Smart India Hackathon UI/UX Design',
    category: 'UI/UX & Civic Tech',
    status: 'Concept & UI/UX',
    description:
      'A Smart India Hackathon-related project focused on improving land governance through accessible, transparent digital workflows.',
    implementedFeatures: [
      'UI/UX design and user flow architecture',
      'Figma-based interface design and component layout',
    ],
    techStack: ['Figma', 'UI/UX Design'],
    screenshots: [],
    screenshotNote: 'Add Figma exports or interface screenshots to public/screenshots/dhartione/.',
  },
  {
    id: 'movie-review-compiler',
    title: 'Movie Review Compiler',
    subtitle: 'Centralized Review Aggregation & Comparison',
    category: 'Application Concept',
    status: 'In Documentation',
    description:
      'A centralized platform concept designed to collect movie reviews in one place so users can compare perspectives cleanly without switching across multiple sources.',
    implementedFeatures: [
      'Centralized movie review collection and comparison concept',
    ],
    techStack: ['Verified stack to be added with source'],
    screenshots: [],
    screenshotNote: 'Add application screenshots to public/screenshots/movie-review-compiler/ when available.',
  },
  {
    id: 'food-verse-ai',
    title: 'Food Verse AI',
    subtitle: 'AI-Oriented Food Application',
    category: 'AI Application',
    status: 'In Documentation',
    description:
      'An AI-oriented food application in the project portfolio. Detailed feature documentation, tech stack, and visual previews will be updated alongside project screenshots and source code.',
    implementedFeatures: [
      'Project slot prepared for verified feature breakdown and screenshots',
    ],
    techStack: ['Stack to be documented from source'],
    screenshots: [],
    screenshotNote: 'Add screenshots to public/screenshots/food-verse-ai/ to populate this gallery.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'ServiceNow Virtual Internship Program',
    issuer: 'ServiceNow',
    focus: 'Enterprise platform workflows, cloud fundamentals, and virtual internship training.',
  },
  {
    title: 'Apply AI',
    issuer: 'Cisco',
    focus: 'Practical application of Artificial Intelligence concepts and real-world AI workflows.',
  },
  {
    title: 'Data Analytics Essentials',
    issuer: 'Cisco',
    focus: 'Data analysis foundations, data handling, and analytical interpretation.',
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
    name: 'LinkedIn',
    handle: 'ashutosh-pandey-482924451',
    url: 'https://www.linkedin.com/in/ashutosh-pandey-482924451/',
    description: 'Academic milestones, certifications, and professional network.',
  },
];
