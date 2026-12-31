import portraitImg from '../assets/profile.jpg';
import wallPaletteImg from '../assets/WallPalette.png';
import daanManchImg from '../assets/DaanManch.png';
import resumePdf from '../assets/SEJAL MORGHADE_MERN_resume.pdf';

/**
 * Centralized portfolio data.
 * Replace any "[Add ...]" placeholders with your real details/links.
 */

export const profile = {
  brand: 'Sejal',
  name: 'Sejal Morghade',
  firstName: 'Sejal',
  lastName: 'Morghade',
  headline: 'Full Stack Developer',
  subHeadline: 'MERN Stack & Modern Web Engineering',
  greeting: "Hello, I'm",
  heroSummary:
    'I build responsive, user-focused web applications with clean architecture, thoughtful interfaces, and practical functionality.',
  availability: 'Open to Opportunities',
  email: 'sejalmorghade13@gmail.com',
  emailPlaceholder: '[Add email]',
  linkedin: 'https://www.linkedin.com/in/sejalmorghade/',
  linkedinPlaceholder: '[Add LinkedIn URL]',
  github: 'https://github.com/sejalmorghade',
  resumeUrl: resumePdf,
  portraitImage: portraitImg,
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const floatingHeroTags = [
  { label: 'React.js', pos: 'top-left' },
  { label: 'Node.js', pos: 'mid-right' },
  { label: 'MongoDB', pos: 'bottom-left' },
];

export const aboutParagraphs = [
  "I'm a final-year Information Technology student and Full Stack Developer with practical experience building web applications using the MERN stack and Python Full Stack technologies.",
  "Through internships and independent projects, I've focused on frontend engineering, REST API integration, database management, and deploying functional web products.",
  'I care deeply about turning complex ideas into clear, maintainable, and intuitive digital experiences.',
];

export const skillGroups = [
  {
    id: 'frontend',
    index: '01',
    title: 'Frontend',
    offset: 'normal',
    skills: [
      { name: 'HTML5', icon: 'code' },
      { name: 'CSS3', icon: 'palette' },
      { name: 'JavaScript', icon: 'braces' },
      { name: 'React.js', icon: 'layers' },
      { name: 'Bootstrap 5', icon: 'layout' },
    ],
  },
  {
    id: 'backend',
    index: '02',
    title: 'Backend',
    offset: 'shift-down',
    skills: [
      { name: 'Node.js', icon: 'server' },
      { name: 'Express.js', icon: 'terminal' },
      { name: 'Python', icon: 'fileCode' },
    ],
  },
  {
    id: 'database',
    index: '03',
    title: 'Database',
    offset: 'shift-right',
    skills: [
      { name: 'MongoDB', icon: 'database' },
      { name: 'MySQL', icon: 'table' },
    ],
  },
  {
    id: 'tools',
    index: '04',
    title: 'Development Tools',
    offset: 'shift-up',
    skills: [
      { name: 'Git', icon: 'gitBranch' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'codeSquare' },
      { name: 'Postman', icon: 'send' },
      { name: 'AWS EC2', icon: 'cloud' },
    ],
  },
];

// Primary featured showcases
export const featuredProjects = [
  {
    number: '01',
    title: 'Smart Wall Paint Visualizer',
    shortTag: 'Interactive Visualizer',
    status: 'Completed',
    description:
      'An interactive wall paint visualization web application allowing users to select wall regions, customize colors and patterns, adjust opacity, and preview before-and-after interiors.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    liveUrl: 'https://wallpalette.duckdns.org/',
    githubUrl: 'https://github.com/sejalmorghade/Smart-Wall-Paint-Visualizer',
    image: wallPaletteImg,
    placeholderHint: 'Replace with actual Smart Wall Paint Visualizer screenshot',
    variant: 'visualizer',
  },
  {
    number: '02',
    title: 'Daan Manch',
    shortTag: 'Donation & Reuse Platform',
    status: 'Completed',
    description:
      'A web-based donation and reuse platform connecting donors with NGOs and individual beneficiaries to donate clothes and household items, with verification, tracking, notifications, and admin management.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Bootstrap 5'],
    liveUrl: 'https://daanmanch.duckdns.org/',
    githubUrl: 'https://github.com/sejalmorghade/daan-manch',
    image: daanManchImg,
    placeholderHint: 'Replace with actual Daan Manch screenshot',
    variant: 'daan',
  },
];

// Preserved earlier projects shown in the clean Editorial Archive strip
export const archiveProjects = [
  {
    title: 'Calculator',
    category: 'Frontend Mini Project',
    tech: 'HTML • CSS • JavaScript',
    liveUrl: '',
    githubUrl: 'https://github.com/sejalmorghade/calculator',
  },
  {
    title: 'Analog Clock',
    category: 'Frontend Mini Project',
    tech: 'HTML • CSS • JavaScript',
    liveUrl: '',
    githubUrl: 'https://github.com/sejalmorghade/analog-clock',
  },
  {
    title: 'Meesho Landing Page',
    category: 'UI Layout Clone',
    tech: 'HTML • CSS',
    liveUrl: '',
    githubUrl: 'https://github.com/sejalmorghade/meesho-landing-page-clone',
  },
  {
    title: 'Home Decor',
    category: 'Responsive Web Design',
    tech: 'HTML • CSS • Bootstrap',
    liveUrl: '',
    githubUrl: 'https://github.com/sejalmorghade/Bootstrap_Home-Decore',
  },
];

export const experiences = [
  {
    index: '01',
    organization: 'Unified Mentor',
    role: 'Full Stack Web Development',
    type: 'Internship',
    duration: '1 Oct 2026 – 1 Jan 2027',
  },
  {
    index: '02',
    organization: 'Saiket Systems',
    role: 'Full Stack Development',
    type: 'Internship',
    duration: 'May 2025 – June 2025',
  },
  {
    index: '03',
    organization: 'Teachnook',
    role: 'Web Development',
    type: 'Internship',
    duration: '30 Aug 2024 – 30 Oct 2024',
  },
];

export const education = {
  degree: 'B.Tech',
  field: 'Information Technology',
  institution: 'Dr. Babasaheb Ambedkar Technological University',
  years: '2022–2026',
};
