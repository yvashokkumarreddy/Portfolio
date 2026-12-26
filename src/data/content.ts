export interface SocialLink { label: string; url: string; icon: 'github' | 'linkedin' | 'mail' | 'twitter'; }
export const personal = {
  name: 'Yeduru Venkata Ashok Kumar Reddy', role: 'Full Stack Developer',
  tagline: 'I build end-to-end web applications with a strong focus on backend architecture, REST APIs, authentication, database integration, and reliable application functionality. I enjoy solving complex backend challenges and connecting them with clean, intuitive frontend experiences.',
  email: 'venkataashokkumarreddy.y@gmail.com', phone: '+91 8179337134', location: 'Bengaluru, Karnataka, India', relocation: 'Open to immediate relocation to Hyderabad',
  availability: 'Open to Full Stack Developer, Backend Developer, and Software Engineer opportunities.',
  resumeFileName: 'Ashok_Kumar_Reddy_Resume.pdf',
};
export const socials: SocialLink[] = [
  { label: 'GitHub', url: 'https://github.com/yvashokkumarreddy', icon: 'github' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/venkata-ashok-kumar-reddy-yeduru-b5824b24a', icon: 'linkedin' },
  { label: 'Email', url: 'mailto:venkataashokkumarreddy.y@gmail.com', icon: 'mail' },
];
export const summary = {
  resume: 'Full Stack Developer with a strong interest in backend engineering and hands-on experience developing REST APIs, integrating databases, and building web applications using Node.js, Express.js, React.js, MongoDB, and PostgreSQL. Passionate about developing reliable backend solutions, implementing business logic, and delivering well-tested full-stack applications.',
  short: 'I enjoy working across the full application stack, with a particular passion for backend engineering. My API and database development experience, combined with software testing, helps me approach application reliability with care.',
  strengths: [
    { title: 'Backend architecture', detail: 'I am interested in structuring backend components and API responsibilities. My internship work included Node.js and Express.js API development.' },
    { title: 'REST API development', detail: 'Developed 10+ REST API endpoints with CRUD operations and application business logic.' },
    { title: 'Database design and integration', detail: 'Integrated PostgreSQL during my internship and have MongoDB in my full-stack project toolkit.' },
    { title: 'Authentication and authorization', detail: 'Authentication is part of my full-stack experience and technical toolkit. I avoid attributing project-specific behavior where source details are unavailable.' },
    { title: 'Business logic', detail: 'Implemented application business logic as part of backend API work at Smartify Software Solutions.' },
  { title: 'Performance and reliability', detail: 'At Kajkarma, I debugged frontend state and backend API issues through testing and code refactoring, helping improve application reliability.' },
    { title: 'Technical problem solving', detail: 'I enjoy investigating backend challenges and working through API and frontend integration issues with teammates.' },
    { title: 'Full-stack collaboration', detail: 'Worked with frontend developers on API integrations and used Git and Bitbucket in team development.' },
  ],
};
export const education = [
  { degree: 'B.Tech in Electronics and Communication Engineering', institution: 'RGUKT IIIT Ongole', period: '2022–2026', detail: 'CGPA: 8.3' },
  { degree: 'Industry Ready Certification in Full Stack Development', institution: 'Nxtwave Disruptive Technologies Private Limited', period: '2022–2026', detail: 'Full Stack Development' },
  { degree: 'Pre-University Course (PUC)', institution: 'RGUKT IIIT Ongole', period: '2020–2022', detail: 'CGPA: 9.3' },
];
export const certifications: { title: string; issuer: string; date: string; credentialUrl: string }[] = [];
export interface SkillItem { name: string; }
export interface SkillCategory { category: string; items: SkillItem[]; }
const skillItems = (names: string[]) => names.map((name) => ({ name }));
export const skills: SkillCategory[] = [
  { category: 'Backend Development', items: skillItems(['Node.js', 'Express.js', 'RESTful APIs', 'Next.js API Route Handlers', 'JWT authentication']) },
  { category: 'Databases', items: skillItems(['PostgreSQL', 'MongoDB', 'Supabase', 'Drizzle ORM']) },
  { category: 'Frontend Development', items: skillItems(['React.js', 'Next.js', 'HTML5', 'CSS3', 'Responsive UI Design', 'Tailwind CSS', 'Bootstrap']) },
  { category: 'Programming Languages', items: skillItems(['JavaScript (ES6+)', 'Python', 'SQL']) },
  { category: 'Development Tools', items: skillItems(['Git', 'GitHub', 'Bitbucket', 'Postman', 'Vercel', 'Render']) },
  { category: 'Software Engineering and Quality Assurance', items: skillItems(['Functional testing', 'Debugging', 'API integration', 'Defect tracking', 'Data structures and algorithms']) },
];
export interface ExperienceItem { role: string; company: string; period: string; summary: string; responsibilities: string[]; tech: string[]; }
export const experience: ExperienceItem[] = [
  { role: 'Full Stack Developer Intern', company: 'Kajkarma Innovations Pvt. Ltd.', period: 'May 2026 – Dec 2026', summary: 'Built and shipped end-to-end web features across frontend, backend, and database workflows in an agile product environment.', responsibilities: [
    'Built and shipped full-stack web features using React.js, Next.js, Node.js, and Express.js.',
    'Designed and integrated RESTful APIs for frontend-backend data flow and application workflows.',
    'Worked with PostgreSQL and MongoDB schemas and CRUD operations for application data.',
    'Debugged frontend state and backend API issues through testing and code refactoring.',
    'Collaborated with engineering teammates using Git workflows and contributed to weekly releases.',
  ], tech: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'RESTful APIs', 'PostgreSQL', 'MongoDB', 'Git'] },
  { role: 'Software Developer Trainee Intern', company: 'Smartify Software Solutions LLP', period: 'May 2025 – October 2025', summary: 'Built backend functionality and collaborated on API integration during a six-month internship.', responsibilities: [
    'Developed 10+ REST API endpoints using Node.js and Express.js.',
    'Implemented CRUD operations and application business logic.',
    'Integrated PostgreSQL and optimized SQL queries for structured application records.',
    'Collaborated with frontend developers to implement API integrations and resolve integration issues.',
    'Used Git and Bitbucket for version control and collaborative development.',
  ], tech: ['Node.js', 'Express.js', 'PostgreSQL', 'SQL', 'Git', 'Bitbucket', 'Postman'] },
];
export interface Project { slug: string; name: string; imgUrl?: string; projectImgs: string[]; tagline: string; description: string; features: string[]; challenges: string[]; tech: string[]; liveUrl?: string; githubUrl?: string; repositories?: { label: string; url: string }[]; status: string; notes?: string; backendSummary?: string; }
export const projects: Project[] = [
  { slug: 'grozaar', name: 'GroZaar', imgUrl: '/projects/grozaar.png', projectImgs: ['/projects/grozaar.png', '/projects/grozaar-2.png', '/projects/grozaar-3.png'], tagline: 'Full-stack grocery e-commerce application', description: 'A grocery e-commerce application with product and order workflows, a React client, and a Node.js/Express backend integrated with MongoDB.', features: ['Product and order workflows', 'REST APIs for product, cart, and user resources', 'MongoDB integration', 'JWT authentication'], challenges: [], tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'], liveUrl: 'https://grozaar.vercel.app/', githubUrl: 'https://github.com/yvashokkumarreddy/Grozaar-Full-Stack-Client', repositories: [{ label: 'Frontend repository', url: 'https://github.com/yvashokkumarreddy/Grozaar-Full-Stack-Client' }, { label: 'Backend repository', url: 'https://github.com/yvashokkumarreddy/Grozaar-Full-Stack-Server' }], status: 'Live demo', backendSummary: 'Existing project notes describe a React client, Node.js/Express REST API, MongoDB integration, and JWT authentication. The notes do not identify the individual ownership of each component.', notes: 'Project source could not be inspected during this update, so error-handling details, test coverage, and specific challenges and fixes are not claimed.' },
  { slug: 'pgmanagementhub', name: 'PGManagementHub', imgUrl: '/projects/pgmanagementhub-dashboard.png', projectImgs: ['/projects/pgmanagementhub-dashboard.png', '/projects/pgmanagementhub-profile.png', '/projects/pgmanagementhub-rooms.png'], tagline: 'Full-stack paying guest accommodation platform', description: 'A full-stack property management platform built with Next.js and React.js, with API route handlers using Supabase PostgreSQL through Drizzle ORM.', features: ['Tenant onboarding, room allocation, and occupancy tracking', 'Monthly rent tracking with partial payments, payment history, and balance calculations', 'PostgreSQL-backed API route handlers with server-side search, status filtering, and pagination', 'Owner dashboard, room inventory, and public PG profile'], challenges: [], tech: ['Next.js', 'React.js', 'JavaScript', 'Drizzle ORM', 'Supabase', 'PostgreSQL'], liveUrl: 'https://pgmanagementhub.vercel.app/', githubUrl: 'https://github.com/yvashokkumarreddy/pg-management-systems', status: 'Live demo', backendSummary: 'The resume identifies Next.js API Route Handlers backed by PostgreSQL through Supabase, with server-side search, status filtering, pagination, rent tracking, and balance calculations.', notes: 'Project details and technologies are drawn from the supplied resume; implementation-specific authentication, error-handling, and test details are not stated there.' },
  { slug: 'isopennow', name: 'IsOpenNow', imgUrl: '/projects/isopennow.png', projectImgs: ['/projects/isopennow.png', '/projects/isopennow-2.png'], tagline: 'Community-driven shop availability', description: 'A full-stack application for discovering shop availability, with location-based discovery, a map interface, and community-driven status updates.', features: ['Shop availability status', 'Location-based discovery', 'Map-based interface', 'Community-driven updates'], challenges: [], tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'], liveUrl: 'https://isopennow.vercel.app/', githubUrl: 'https://github.com/yvashokkumarreddy/isShopOpen', status: 'Live demo', backendSummary: 'Existing project notes identify a MERN full-stack application. They do not document API architecture, authentication behavior, or individual backend ownership.', notes: 'Community-driven updates are not described as genuinely real-time. Confirm browser location permission requirements in the live demo because the implementation could not be inspected here.' },
];
export const testimonials: { quote: string; author: string; role: string }[] = [];
export const faqs = [
  { q: 'What kind of role are you looking for?', a: personal.availability },
  { q: 'What do you enjoy building most?', a: 'I enjoy building backend APIs and full-stack applications, with attention to data handling, integration, and quality.' },
  { q: 'Do you have professional experience?', a: 'I have 13 months of internship experience, including full-stack development at Kajkarma and backend development at Smartify Software Solutions.' },
  { q: 'Where are you based?', a: `${personal.location}. ${personal.relocation}.` },
];
export const blogPlaceholder = { note: '' };




