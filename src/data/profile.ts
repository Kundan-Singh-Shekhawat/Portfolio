export const profile = {
  name: 'Kundan Singh Shekhawat',
  brand: 'Kundan',
  location: 'Jodhpur, India',
  intro: "I'm Kundan Singh Shekhawat, a final-year CSE (AI/ML) student in Jodhpur. I build Python backends and web apps with AI features.",
  about: "I'm in my final year of Computer Science Engineering, specializing in AI and machine learning at Jodhpur Institute of Engineering and Technology.",
  focus: "I build Python backends, interactive web applications, and machine learning services. I'm particularly interested in how AI can become part of everyday software.",
  availability: "I'm open to internships and full-time opportunities.",
  education: 'JIET · Class of 2027',
  resume: '/resume.pdf',
  contact: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/kundan-singh-shekhawat-ai/' },
    { label: 'GitHub', href: 'https://github.com/Kundan-Singh-Shekhawat' },
    { label: 'Email', href: 'mailto:kbtjodh@gmail.com' },
  ],
  skills: [
    { label: 'Languages', items: ['Python', 'JavaScript', 'C', 'C++'] },
    { label: 'Backend', items: ['FastAPI', 'Flask', 'SQLAlchemy'] },
    { label: 'Frontend', items: ['React', 'Gradio'] },
    { label: 'AI & ML', items: ['Scikit-learn', 'Pandas', 'NumPy'] },
    { label: 'Databases', items: ['SQLite'] },
    { label: 'Tools', items: ['Docker', 'Git', 'pytest', 'Linux', 'AWS EC2'] },
  ],
}

export const medmax = {
  id: 'medmax', name: 'MedMax', short: 'MedMax',
  description: 'Formerly MediVision.AI, MedMax is my final-year AI doctor app prototype.',
  note: 'Prototype, not medical advice.',
  stack: ['Gradio', 'Llama 3.3 via Groq', 'ElevenLabs/gTTS'],
  repo: '', // TODO: repository URL
}

export const projects = [
  { id: 'malicious-link-detector', name: 'Malicious Link Detector', short: 'Link Detector',
    description: 'Detects malicious links with about 93% accuracy.', stack: ['FastAPI', 'Docker'],
    repo: 'https://github.com/Kundan-Singh-Shekhawat/malicious-link-detector' },
  medmax,
  { id: 'meeting-room-booking', name: 'Meeting Room Booking System', short: 'Room Booking',
    description: 'A shared room calendar that prevents double bookings, built as a software engineering assessment.',
    stack: ['Flask', 'React', 'SQLite'], repo: 'https://github.com/Kundan-Singh-Shekhawat/meeting-room-booking' },
  { id: 'web-interaction-bot-detector', name: 'Web Interaction Bot Detector', short: 'Bot Detector',
    description: 'A classifier that uses browsing behavior to spot automated sessions.', stack: ['Python', 'scikit-learn', 'Pandas', 'NumPy'],
    repo: 'https://github.com/Kundan-Singh-Shekhawat/web-interaction-bot-detector' },
]

export const navigation = ['Home', 'Projects', 'About', 'Skills', 'Contact']

export const SITE = {
  name: 'Kundan Singh Shekhawat',
  role: 'Python Full-Stack Developer',
  heroVideoUrl:
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260826_041744_63efcd78-bf7d-4039-99e2-2461e8a61903.mp4',
  introLine1: "Hey there, I'm Kundan Singh Shekhawat,",
  introLine2: 'Python Full-Stack Developer — APIs, React & ML',
  typewriterText:
    'I build REST APIs, React frontends, and ML-powered services that ship to production.',
  email: 'kbtjodh@gmail.com',
  githubUrl: 'https://github.com/Kundan-Singh-Shekhawat',
  githubDisplay: 'Kundan-Singh-Shekhawat',
  linkedinUrl: 'https://www.linkedin.com/in/kundan-singh-shekhawat-ai/',
  linkedinDisplay: 'kundan-singh-shekhawat-ai',
  resumeUrl: '/resume.pdf',
  profileImage: '/images/profile.jpg',
  location: 'Jaipur, India · Open to remote',
  availability: 'Open to internships and full-time roles, graduating 2027',
  primaryFocus: 'Python Backend, FastAPI, Flask, React & ML Serving',
  educationShort: 'Jodhpur Institute of Engineering and Technology',
  bio: 'Python full-stack developer and third-year B.Tech student (Computer Science, AI & ML) who builds REST APIs, React frontends, and database-backed applications. Experienced in integrating trained machine learning models into production-style services with FastAPI, Docker, and AWS EC2. Focused on clean API design, modular code structure, automated testing, and shipping working software end to end.',
} as const;

export interface FeaturedProjectData {
  id: string;
  number: string;
  eyebrow: string;
  plateLeft: string;
  plateRight: string;
  title: string;
  architecturalSummary: string;
  stackEyebrow: string;
  subHeadline: string;
  metrics?: string;
  leadSummary: string;
  problem: string;
  solution: string;
  keyDetails: string[];
  stack: string[];
  githubUrl: string;
  liveUrl: string | null;
}

export const FEATURED_PROJECTS: FeaturedProjectData[] = [
  {
    id: 'malicious-link-detector',
    number: '01',
    eyebrow: '01 / FEATURED CASE STUDY',
    plateLeft: 'PLATE 01 · ML INFERENCE API',
    plateRight: 'DOCKER · AWS EC2',
    title: 'Malicious Link Detector',
    architecturalSummary: 'A Python API that estimates how likely a link is to be malicious.',
    stackEyebrow: '01 / FASTAPI · SCIKIT-LEARN · AWS EC2',
    subHeadline: 'Try a different risk threshold',
    metrics: '93% accuracy · 91% precision · 92% recall',
    leadSummary: 'Move the slider to see which links get flagged. A lower threshold catches more suspicious links but can also flag safe ones.',
    problem:
      'Static keyword rules struggle to catch obfuscated phishing and malicious URLs, while offline models need a consistent serving schema and configurable decision thresholds to run reliably in production.',
    solution:
      'Built a containerized FastAPI inference service that loads the trained TF-IDF Logistic Regression model once at startup, persists feature names for schema consistency, and exposes a configurable probability threshold deployed on AWS EC2.',
    keyDetails: [
      'Loads the trained TF-IDF Logistic Regression model once at startup for efficient inference',
      'Persists feature names so training and serving schemas stay consistent',
      'Configurable decision threshold separates model confidence from decision policy',
      'Trained offline to 93% accuracy, 91% precision, and 92% recall on the test set (up from 72% keyword baseline)',
      'Containerized with Docker, deployed on AWS EC2, interactive API docs via Swagger UI',
    ],
    stack: ['Python', 'FastAPI', 'scikit-learn', 'Pandas', 'Docker', 'AWS EC2'],
    githubUrl: 'https://github.com/Kundan-Singh-Shekhawat/malicious-link-detector',
    liveUrl: null,
  },
  {
    id: 'meeting-room-booking',
    number: '02',
    eyebrow: '02 / FEATURED CASE STUDY',
    plateLeft: 'PLATE 02 · FULL-STACK WEB APP',
    plateRight: 'FLASK · SQLALCHEMY · REACT · PYTEST',
    title: 'Meeting Room Booking System',
    architecturalSummary: 'A shared room calendar that prevents double bookings.',
    stackEyebrow: '02 / FLASK · SQLALCHEMY · REACT · PYTEST',
    subHeadline: 'Find an open time slot',
    leadSummary: 'Pick a room, duration, and start time. The API checks the request against existing bookings and reports any conflict.',
    problem:
      'Room scheduling requires strict overlap prevention and a predictable API response contract so the frontend can reliably display rooms, bookings, and conflict errors.',
    solution:
      'Engineered a Flask and SQLAlchemy backend with time-slot conflict rules isolated in a dedicated service layer, modular room and booking blueprints, a unified {data, error} JSON envelope for the React frontend, and automated pytest coverage.',
    keyDetails: [
      'REST endpoints return a unified {data, error} response envelope for predictable client parsing',
      'Time-slot conflict logic isolated inside a dedicated service layer, separate from Flask routing',
      'Routes split into modular room and booking blueprints for testability and extension',
      'Automated pytest suite covering non-overlapping, exact, and partial overlap conflict cases',
    ],
    stack: ['Python', 'Flask', 'SQLAlchemy', 'SQLite', 'React', 'pytest', 'REST APIs'],
    githubUrl: 'https://github.com/Kundan-Singh-Shekhawat/meeting-room-booking',
    liveUrl: null,
  },
  {
    id: 'web-interaction-bot-detector',
    number: '03',
    eyebrow: '03 / FEATURED CASE STUDY',
    plateLeft: 'PLATE 03 · MACHINE LEARNING',
    plateRight: '89% ACCURACY',
    title: 'Web Interaction Bot Detector',
    architecturalSummary: 'A classifier that uses browsing behavior to spot automated sessions.',
    stackEyebrow: '03 / SCIKIT-LEARN · PANDAS · NUMPY',
    subHeadline: 'Compare two browsing patterns',
    metrics: '89% accuracy',
    leadSummary: 'Switch between human and bot sessions to compare their interaction patterns and scores.',
    problem:
      'Automated bots can spoof standard HTTP headers, requiring behavioral session analysis with adjustable risk tolerance to balance false positives and false negatives.',
    solution:
      'Developed a machine learning classifier driven by behavioral interaction features and probability thresholding, evaluated against synthetic sessions including fast humans and stealthy bots.',
    keyDetails: [
      '89% classification accuracy driven by behavioral interaction telemetry features',
      'Built around probability scores with adjustable thresholds so actions (allow, CAPTCHA, block) match risk tolerance',
      'Evaluated on synthetic sessions including edge cases like fast humans and stealthy bots',
      'Separates feature extraction from decision thresholding for clean deployment tuning',
    ],
    stack: ['Python', 'scikit-learn', 'Pandas', 'NumPy'],
    githubUrl: 'https://github.com/Kundan-Singh-Shekhawat/web-interaction-bot-detector',
    liveUrl: null,
  },
];

export const ARCHIVE_EXTRA = {
  number: 'ARCHIVE',
  category: 'Command-Line Tool',
  title: 'taskr',
  summary:
    'A lightweight terminal task manager to add, list, complete, and delete tasks, stored in a local JSON file.',
  stack: ['Python', 'JSON', 'CLI'],
  githubUrl: 'https://github.com/Kundan-Singh-Shekhawat/taskr',
  liveUrl: null as string | null,
};

export interface SkillGroup {
  title: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  { title: 'Backend, APIs & Data Persistence', items: ['Python', 'FastAPI', 'Flask', 'REST / OpenAPI', 'Uvicorn', 'SQLAlchemy', 'SQLite', 'Service-Layer Architecture'] },
  { title: 'Applied AI, ML & Analytics', items: ['scikit-learn', 'TF-IDF + Logistic Regression', 'Model Serving APIs', 'Probability Thresholding', 'Text Classification', 'Pandas', 'NumPy', 'Matplotlib', 'GenAI Fundamentals'] },
  { title: 'Frontend & Core Languages', items: ['React', 'JavaScript (JSX)', 'REST API Consumption', 'C', 'C++'] },
  { title: 'Testing, DevOps & Tooling', items: ['pytest', 'Business-Logic Unit Testing', 'Docker', 'AWS EC2', 'Git', 'Linux'] },
];

