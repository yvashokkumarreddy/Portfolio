// ============================================================================
// SINGLE SOURCE OF TRUTH
// Every field below is either taken directly from Resume_Privacy_Safe_Template.md
// or explicitly marked as a PLACEHOLDER that you must fill in before deploying.
// Search this file for "PLACEHOLDER" to find everything that needs your input.
// ============================================================================

export interface SocialLink {
  label: string;
  url: string;
  icon: 'github' | 'linkedin' | 'mail' | 'twitter';
}

export const personal = {
  name: 'YEDURU VENKATA ASHOK KUMAR REDDY', // resume had YOUR_NAME
  role: 'MERN Stack & Backend Developer',
  tagline: 'I build reliable APIs and clean, fast web applications.',
  email: 'venkataashokkumarreddy.y@gmail.com',
  phone: '+91 8179337134',
  location: 'Bengaluru, Karnataka, India',
  availability: 'Open to full-time Software Engineering and Full Stack Developer roles,',
  resumeFileName: 'PLACEHOLDER — add your real resume PDF to /public/resume.pdf',
};

export const socials: SocialLink[] = [
  { label: 'GitHub', url: 'https://github.com/yvashokkumarreddy', icon: 'github' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/venkata-ashok-kumar-reddy-yeduru-b5824b24a', icon: 'linkedin' },
  { label: 'Email', url: 'mailto:venkataashokkumarreddy.y@gmail.com', icon: 'mail' },
];

export const summary = {
  short:
    'Backend-leaning full-stack developer who builds REST APIs and web apps with the MERN stack. Comfortable across the stack — from database schema to React UI — with a focus on clean authentication, solid data handling, and working well inside a team.',
  strengths: [
    { title: 'API Design', detail: 'Designed and shipped 10+ REST endpoints in a production internship codebase.' },
    { title: 'Authentication', detail: 'Implemented JWT-based auth flows end to end, from schema to protected routes.' },
    { title: 'Full-Stack Fluency', detail: 'Equally comfortable in React on the frontend and Node/Express/PostgreSQL on the backend.' },
    { title: 'Collaborative Workflow', detail: 'Worked cross-functionally with a frontend team using Git and Bitbucket in a real dev workflow.' },
  ],
};

export const education = [
  {
    degree: 'Bachelor of Technology — Electronics & Communication Engineering',
    institution: 'Rajiv Gandhi University of Knowledge Technologies - IIIT Ongole',
    period: '2022-2026',
    detail: 'CGPA: 8.3',
  },
  {
    degree: 'Pre-University Course',
    institution: 'Rajiv Gandhi University of Knowledge Technologies - IIIT Ongole',
    period: '2020-2022',
    detail: 'CGPA: 9.3',
  },
];

export const certifications = [
  {
    title: 'Industry Ready Certification in Full Stack Development',
    issuer: 'PLACEHOLDER — issuing organization',
    date: 'PLACEHOLDER — date issued',
    credentialUrl: 'PLACEHOLDER — verification link, if available',
  },
];

export interface SkillItem {
  name: string;
  level: number; // 0-100, used for animated progress bars
}
export interface SkillCategory {
  category: string;
  items: SkillItem[];
}

// Proficiency levels below are reasonable estimates based on resume depth
// (years of use, project count). Adjust the numbers to reflect your real comfort level.
export const skills: SkillCategory[] = [
  {
    category: 'Frontend',
    items: [
      { name: 'React.js', level: 88 },
      { name: 'JavaScript', level: 88 },
      { name: 'Next.js', level: 72 },
      { name: 'Tailwind CSS', level: 85 },
      { name: 'HTML / CSS', level: 90 },
      { name: 'Bootstrap', level: 75 },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', level: 85 },
      { name: 'Express.js', level: 90 },
      { name: 'REST API Design', level: 85 },
      { name: 'Python', level: 68 },
      { name: 'Authentication (JWT)', level: 90 },
    ],
  },
  {
    category: 'Databases',
    items: [
      { name: 'MongoDB', level: 80 },
      { name: 'PostgreSQL', level: 90 },
    ],
  },
  {
    category: 'Tools & Practices',
    items: [
      { name: 'Git / GitHub', level: 85 },
      { name: 'Bitbucket', level: 75 },
      { name: 'Postman', level: 82 },
      { name: 'Data Structures & Algorithms', level: 75 },
    ],
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  summary: string;
  responsibilities: string[];
  tech: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: 'Software Developer Trainee Intern',
    company: 'Smartify Software Solutions LLP',
    period: 'May 2025 – Oct 2025',
    summary:
      'Built and shipped backend functionality for a production application, working directly alongside a frontend team in a real Git-based workflow.',
    responsibilities: [
      'Engineered backend modules using Node.js and Express.js that powered core application features.',
      'Designed and implemented 10+ REST API endpoints, covering CRUD operations and business logic.',
      'Integrated PostgreSQL as the primary data store, including schema and query design.',
      'Collaborated closely with the frontend team to align API contracts and resolve integration issues.',
      'Used Git and Bitbucket for version control and code review in a team workflow.',
    ],
    tech: ['Node.js', 'Express.js', 'PostgreSQL', 'Git', 'Bitbucket'],
  },
  {
  role: 'Software Developer',
  company: 'Kajkarma',
  period: 'May 2026 – Present',
  summary:
    'Started in QA and software testing, gaining hands-on experience with product workflows and quality assurance, with a planned transition into full-stack development.',
  responsibilities: [
    'Performed functional and feature testing for production applications.',
    'Identified, documented, and tracked bugs across application modules.',
    'Worked closely with developers to verify fixes and ensure feature quality.',
    'Gained hands-on experience with application workflows and real-world product development.',
    'Transitioning into full-stack development, contributing to frontend and backend development.',
  ],
  tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Git'],
},
];

export interface Project {
  slug: string;
  name: string;
  imgUrl: string;
  projectImgs: string[] ;
  tagline: string;
  description: string;
  features: string[];
  challenges: string[];
  tech: string[];
  liveUrl?: string; // PLACEHOLDER if empty
  githubUrl?: string; // PLACEHOLDER if empty
  isPlaceholder?: boolean; // true if the project itself isn't in the resume
  stats?: { label: string; value: string }[];
}

export const projects: Project[] = [
  {
    slug: 'grozaar',
    name: 'GroZaar',
    imgUrl: '/projects/grozaar.png',
    projectImgs: ['/projects/grozaar.png', '/projects/grozaar-2.png', '/projects/grozaar-3.png'],
    tagline: 'E-commerce backend with secure authentication',
    description:
      'An ecommerce web application backend built to handle product data, user accounts, and secure checkout-adjacent flows. Focused on clean REST API structure and JWT-based authentication.',
    features: [
      'JWT authentication for secure, stateless user sessions',
      'REST API layer for product, cart, and user resources',
      'Structured backend services separating routes, controllers, and data access',
    ],
    challenges: [
      'Designed the authentication flow to keep tokens secure while keeping the API stateless and easy to scale.',
      'Structured REST endpoints to stay predictable and consistent as the resource list grew.',
    ],
    tech: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST API'],
    liveUrl: 'https://grozaar.vercel.app/',
    githubUrl: 'PLACEHOLDER — GitHub repo link',
    stats: [{ label: 'API Endpoints', value: '10+' }],
  },
  {
    slug: 'isopennow',
    name: 'IsOpenNow',
    imgUrl: '/projects/isopennow.png',
    projectImgs: ['/projects/isopennow.png', '/projects/isopennow-2.png'],
    tagline: 'Real-time, community-driven shop availability map',
    description:
      'A MERN stack application that shows whether nearby shops are currently open, using community-submitted updates plotted on an interactive map — solving the everyday problem of not knowing a shop\'s real hours.',
    features: [
      'Interactive map showing real-time shop open/closed status',
      'Community-driven updates so availability stays current',
      'Full MERN stack implementation from database to UI',
    ],
    challenges: [
      'Kept shop status data fresh and trustworthy despite relying on crowdsourced updates.',
      'Balanced map performance with a real-time-feeling update experience.',
    ],
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    liveUrl: 'https://isopennow.vercel.app/',
    githubUrl: 'PLACEHOLDER — GitHub repo link',
    stats: [{ label: 'Stack', value: 'MERN' }],
  },
  {
    slug: 'traintrack360',
    name: 'TrainTrack360',
    imgUrl: '/projects/traintrack360.png',
    projectImgs: ['/projects/traintrack360.png', '/projects/traintrack360-2.png', '/projects/traintrack360-3.png'],
    tagline: 'PLACEHOLDER — one-line project description',
    description:
      'PLACEHOLDER — this project was named in your brief but is not described in your resume. Add a short description of what TrainTrack360 does, who it is for, and what problem it solves.',
    features: ['PLACEHOLDER — key feature 1', 'PLACEHOLDER — key feature 2', 'PLACEHOLDER — key feature 3'],
    challenges: ['PLACEHOLDER — a technical challenge you solved'],
    tech: ['PLACEHOLDER — tech stack used'],
    liveUrl: 'PLACEHOLDER',
    githubUrl: 'PLACEHOLDER',
    isPlaceholder: true,
  },
  
];

export const testimonials = [
  {
    quote: 'PLACEHOLDER — add a short quote from a manager, mentor, or teammate.',
    author: 'PLACEHOLDER — Name',
    role: 'PLACEHOLDER — Role, Company',
  },
];

export const faqs = [
  {
    q: 'What kind of role are you looking for?',
    a: `${personal.availability}. preferably in Bengaluru. Interested in backend and full-stack development opportunities with a focus on building scalable, real-world applications.`,
  },
  {
    q: 'What do you enjoy building most?',
    a: 'Backend systems and APIs — designing clean, predictable endpoints and getting the data layer right — while staying comfortable building the React UI on top.',
  },
  {
    q: 'Do you have professional experience?',
    a: 'Yes, I have professional experience in software development and QA, including backend development, API development, testing, and team-based product development.',
  },
  {
    q: 'Are you open to relocation?',
    a: 'Yes, I am open to opportunities in Bengaluru and  other locations as well, depending on the role and company.',
  },
];

export const blogPlaceholder = {
  note: 'Writing is on the way — check back soon for posts on backend architecture, API design, and lessons from building production features.',
};
