// Portfolio content lives here so it can be updated without changing the layout.
// Review every claim and replace placeholder links before publishing.
export const profile = {
  name: 'Deepika Shree',
  role: 'Computer Science Engineer · Software Developer · Product Builder',
  intro: 'I build software around problems worth solving — from making unfamiliar codebases easier to navigate to exploring AI-driven products and connected systems.',
  location: 'Chennai, India',
  email: 'deepikashreemohandas@gmail.com',
  phone: '+91 8248733350',
  github: 'https://github.com/Deepika-shree',
  linkedin: 'https://www.linkedin.com/in/deepika-shree-37515a330/',
  leetcode: 'https://github.com/Deepika-shree/LeetCode',
  resume: '/resume.pdf',
};

export interface Project {
  name: string;
  category: string;
  year: string;
  summary: string;
  problem: string;
  approach: string;
  architecture: string;
  stack: string;
  contribution: string;
  challenges: string;
  decisions: string;
  status: string;
  repo: string;
  live: string;
  image: string;
  imageAlt: string;
  outcome: string;
}

const blank = {
  architecture: '', contribution: '', challenges: '', decisions: '', status: '',
  repo: '', live: '', image: '', imageAlt: '', outcome: '',
};

export const projects: Project[] = [
  {
    ...blank,
    name: 'LegalMeet', category: 'Full-stack · Legal technology', year: '2026',
    summary: 'A web-based legal consultation platform connecting users with lawyers for discovery, appointment booking, and online consultations.',
    problem: 'Finding suitable legal professionals and arranging consultations can be difficult without a centralized platform.',
    approach: 'Supports lawyer discovery by specialization and location, lawyer profiles, appointment booking, consultation history, ratings and reviews, alongside separate user, lawyer, and admin workflows.',
    stack: 'React, HTML, CSS, JavaScript, Bootstrap, Node.js, Express.js, MongoDB, JWT, Bcrypt, Cloudinary, Nodemailer, REST API',
    status: 'Project repository available on GitHub.',
    repo: 'https://github.com/Deepika-shree/Legal-Meet',
  },
  {
    ...blank,
    name: 'RepoPilot', category: 'Developer tooling', year: '2026',
    summary: 'A contributor assistant that helps developers find their footing in unfamiliar GitHub repositories.',
    problem: 'For a first-time contributor, an unfamiliar repository can make it difficult to understand the codebase, find a suitable issue, or prepare a contribution.',
    approach: 'Provides repository analysis, beginner-friendly issue discovery, structured setup guidance, and a pull-request preparation assistant.',
    stack: 'React, TypeScript, Vite, Python, FastAPI, GitHub REST API',
    status: 'Initial release pushed to GitHub.',
    repo: 'https://github.com/Deepika-shree/RepoPilot',
  },
  {
    ...blank,
    name: 'CashMap', category: 'AI · Shopping intelligence', year: '2024–present',
    summary: 'A cost-efficient shopping assistant designed to make price comparison and purchase decisions more informed.',
    problem: 'Product prices and offers are distributed across sellers, making it difficult to compare options and understand whether a deal is worthwhile.',
    approach: 'Combines e-commerce price comparison, price-drop prediction, discount tracking, and recommendation concepts.',
    stack: 'Flutter, Node.js, MongoDB, SBERT, XGBoost',
    outcome: 'Compares real-time e-commerce prices, predicts price drops, and delivers 18 percent average user savings.',
  },
  {
    ...blank,
    name: 'Air Canvas', category: 'Computer vision', year: '2024–present',
    summary: 'A gesture-based virtual drawing application for touchless interaction.',
    problem: 'Traditional drawing interfaces rely on physical input devices, limiting touchless interaction scenarios.',
    approach: 'Uses live camera input and hand-gesture recognition to let users create and control digital sketches.',
    stack: 'Python, OpenCV, MediaPipe',
    repo: 'https://github.com/Deepika-shree/Air-Canvas',
  },
];

export const venture = {
  name: 'ByteNest Technologies',
  role: 'Founder',
  summary: 'A founder-led software venture focused on building software products and delivering technology services.',
  focus: 'Product development · Full-stack software · Practical technology solutions',
  repo: 'https://github.com/Deepika-shree/bytenest',
};

export const skills: Record<string, string[]> = {
  Programming: ['Python', 'Java', 'C', 'JavaScript'],
  'Frontend & mobile': ['React', 'HTML', 'CSS', 'Flutter'],
  Backend: ['Django', 'Node.js', 'REST APIs'],
  'AI & computer vision': ['SBERT', 'XGBoost', 'OpenCV', 'MediaPipe'],
  'Data & tools': ['MongoDB', 'Firebase', 'Postman', 'Git', 'GitHub'],
};

export interface Entry { title: string; period: string; detail: string; link?: string; kind?: string }
export const experience: Entry[] = [
  { title: 'Web Development Intern · Zealous Services Pvt. Ltd.', period: 'Jun–Jul 2026', detail: 'Built frontend features for team-assigned projects using React and JavaScript tools, collaborating through a shared repository and code review process.', kind: 'Internship' },
  { title: 'Full Stack Development Intern · Zuntra Digital Pvt. Ltd.', period: 'Nov–Dec 2025', detail: 'Worked on React and Django applications, REST API integration, database operations, pull requests, and backend unit tests.', kind: 'Internship' },
  { title: 'Generative AI Intern · Evolve Robotics Lab', period: 'Jun 2025', detail: 'Developed and optimized generative AI models for robotic perception and automation in real-time systems.', kind: 'Internship' },
  { title: 'Internshala Student Partner', period: 'Jun–Jul 2025', detail: 'Represented Internshala through campus outreach, student engagement, and online promotion of learning and internship opportunities.', kind: 'Community' },
];

export const education: Entry[] = [
  { title: 'B.E. Computer Science Engineering · St. Joseph’s Institute of Technology', period: '2024–2028', detail: 'CGPA: 8.34 / 10.0', kind: 'Education' },
  { title: 'Apex Pon Vidyashram Group of CBSE Schools · Velachery', period: '2024', detail: 'Senior Secondary · 85.8%', kind: 'Education' },
];

export const research: Entry[] = [
  { title: 'CashMap — The Cost Efficient Shopping Assistant', period: '2025', detail: 'Aportes Journal, Volume 16, Issue 5, Paper 22, pp. 294–301. Co-authored research paper.', link: 'https://aportesjournal.com/volume-16-issue-5-2025/', kind: 'Publication' },
];

export const certifications: Entry[] = [
  { title: 'NPTEL · Design Thinking', period: 'Completed', detail: 'Elite certification.', kind: 'Certification' },
  { title: 'NPTEL · Database Management Systems', period: 'Completed', detail: 'Course completion.', kind: 'Certification' },
  { title: 'Cisco Networking Academy', period: 'Completed', detail: 'Networking Essentials, Introduction to Cybersecurity, and Apply AI Essentials / Networking Defence.', kind: 'Certification' },
  { title: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate', period: 'Completed', detail: 'Cloud foundations certification.', kind: 'Certification' },
  { title: 'UiPath', period: 'Completed', detail: 'Automation Implementation Methodology Fundamentals.', kind: 'Certification' },
];
