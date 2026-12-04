import amsImg from '../assets/images/project_ams_dashboard_1796385854407.jpg';
import ecommerceImg from '../assets/images/project_ecommerce_store_1796385875924.jpg';
import farmerImg from '../assets/images/project_farmer_support_1796385876437.jpg';
import electronicsImg from '../assets/images/project_electronics_compare_1796385875768.jpg';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: 'academic' | 'live';
  categoryLabel: string;
  summary: string;
  description: string;
  features: string[];
  technologies: string[];
  liveUrl: string | null;
  repoUrl: string;
  statusLabel: string;
  accentHex: string;
  imagePath: string;
  previewType: 'ams' | 'ecommerce' | 'agriculture' | 'comparison';
}

export interface SkillItem {
  name: string;
  category: 'Languages' | 'Web Development' | 'Engineering';
  focus: string;
  level: number;
  note: string;
}

export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  context: string;
  description: string;
  highlights: string[];
}

export const PROFILE = {
  name: 'Shaik Sameer',
  handle: '@jsssameer7',
  githubUrl: 'https://github.com/jsssameer7',
  portraitPath: `${import.meta.env.BASE_URL}assets/aistudio/download_f7231839.jpeg`,
  headlineKicker: 'Computer Science Student · Aspiring Software Developer',
  roles: [
    'Software Developer',
    'Full Stack Developer',
    'Frontend Engineer',
    'Web Development Enthusiast',
  ],
  heroBio:
    "I'm a Computer Science student passionate about software development, web technologies, and building practical projects that solve real-world problems.",
  aboutBullets: [
    {
      label: 'Education',
      text: 'Computer Science student pursuing a diploma in Computer Science.',
    },
    {
      label: 'Focus Area',
      text: 'Interested in software development and modern web application architecture.',
    },
    {
      label: 'Growth',
      text: 'Continuously strengthening programming fundamentals and frontend engineering.',
    },
    {
      label: 'Core Stack',
      text: 'Building interactive web applications with HTML5, JavaScript, and React.js.',
    },
  ],
  careerObjective:
    'My goal is to become a professional software engineer by strengthening my programming fundamentals, developing real-world applications, and continuously learning modern technologies. I believe in learning by building, improving through practice, and using technology to solve meaningful problems.',
  closingMotto: 'Keep Learning. Keep Building. Keep Growing!',
};

export const HERO_METRICS = [
  { value: 4, suffix: '+', label: 'Featured Projects' },
  { value: 3, suffix: '', label: 'Live Deployed Apps' },
  { value: 6, suffix: '+', label: 'Core Technologies' },
  { value: 100, suffix: '%', label: 'Hands-On Learning' },
];

export const SKILLS: SkillItem[] = [
  {
    name: 'Python',
    category: 'Languages',
    focus: 'Problem Solving & Scripting',
    level: 82,
    note: 'Core algorithmic logic, automation, and foundational scripting.',
  },
  {
    name: 'Java',
    category: 'Languages',
    focus: 'Object-Oriented Programming',
    level: 78,
    note: 'Structured OOP design, classes, data modeling, and CS coursework.',
  },
  {
    name: 'C',
    category: 'Languages',
    focus: 'Systems & Fundamentals',
    level: 80,
    note: 'Memory fundamentals, pointers, control flow, and procedural logic.',
  },
  {
    name: 'HTML5',
    category: 'Web Development',
    focus: 'Semantic Markup',
    level: 94,
    note: 'Accessible document structure, forms, and responsive layouts.',
  },
  {
    name: 'JavaScript',
    category: 'Web Development',
    focus: 'Interactive Logic',
    level: 88,
    note: 'ES6+ syntax, DOM orchestration, state management, and async flows.',
  },
  {
    name: 'React.js',
    category: 'Web Development',
    focus: 'Component Architecture',
    level: 86,
    note: 'Reusable UI components, hooks, and responsive client-side apps.',
  },
  {
    name: 'Frontend Development',
    category: 'Engineering',
    focus: 'UI Craft & Usability',
    level: 88,
    note: 'Translating concepts into clean, fast, user-centered interfaces.',
  },
  {
    name: 'Responsive Web Design',
    category: 'Engineering',
    focus: 'Cross-Device Layouts',
    level: 90,
    note: 'Fluid grids and adaptive interfaces across mobile, tablet, and desktop.',
  },
  {
    name: 'Problem Solving',
    category: 'Engineering',
    focus: 'Analytical Thinking',
    level: 85,
    note: 'Breaking real-world challenges into modular, testable solutions.',
  },
  {
    name: 'Basic Software Development',
    category: 'Engineering',
    focus: 'Full-Cycle Building',
    level: 82,
    note: 'Planning, structuring, debugging, and shipping practical applications.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ams',
    index: '01',
    title: 'Academic Management System (AMS)',
    shortTitle: 'Academic Management System',
    category: 'academic',
    categoryLabel: 'Full Stack Academic Platform',
    summary: 'College syllabus and academic progress tracking',
    description:
      'An Academic Management System designed to help colleges track syllabus completion and monitor academic progress across subjects and departments.',
    features: [
      'Track academic syllabus completion across terms.',
      'Monitor subject-wise academic progress in real time.',
      'Help organize and manage structured academic information.',
    ],
    technologies: ['HTML', 'React.js', 'JavaScript', 'Full Stack Development (FSD)'],
    liveUrl: null,
    repoUrl: 'https://github.com/jsssameer7',
    statusLabel: 'Coming Soon',
    accentHex: '#F2B705',
    imagePath: amsImg,
    previewType: 'ams',
  },
  {
    id: 'ecommerce',
    index: '02',
    title: 'E-Commerce Shopping Website',
    shortTitle: 'E-Commerce Website',
    category: 'live',
    categoryLabel: 'Online Storefront',
    summary: 'Online shopping website',
    description:
      'A streamlined e-commerce web application demonstrating the core structure, navigation, and product presentation flow of an online shopping platform.',
    features: [
      'User-friendly shopping interface built for clear product discovery.',
      'Structured product presentation and category browsing.',
      'Responsive web design tailored for desktop and mobile screens.',
    ],
    technologies: ['HTML', 'React.js'],
    liveUrl: 'https://jsssameer7.github.io/E-commerce/',
    repoUrl: 'https://github.com/jsssameer7',
    statusLabel: 'Live Demo',
    accentHex: '#38BDF8',
    imagePath: ecommerceImg,
    previewType: 'ecommerce',
  },
  {
    id: 'agriculture',
    index: '03',
    title: 'Farmer Support Website',
    shortTitle: 'Farmer Support Website',
    category: 'live',
    categoryLabel: 'Agri-Tech Utility',
    summary: 'Agricultural information for farmers',
    description:
      'A farmer-focused web application built to deliver practical agricultural insights, seasonal guidance, and market visibility to support everyday farming decisions.',
    features: [
      'Weather information tailored for farming schedules.',
      'Detailed guidance on seeds and suitable farming seasons.',
      'Seed price information to help farmers understand market rates.',
    ],
    technologies: ['HTML', 'React.js', 'JavaScript'],
    liveUrl: 'https://jsssameer7.github.io/Agriculture/',
    repoUrl: 'https://github.com/jsssameer7',
    statusLabel: 'Live Demo',
    accentHex: '#34D399',
    imagePath: farmerImg,
    previewType: 'agriculture',
  },
  {
    id: 'comparison',
    index: '04',
    title: 'Electronic Product Comparison Website',
    shortTitle: 'Electronic Product Comparison',
    category: 'live',
    categoryLabel: 'Product Discovery & Spec Tool',
    summary: 'Explore and compare electronic products',
    description:
      'An interactive comparison platform designed to help shoppers explore electronic devices side-by-side and evaluate product specifications effortlessly.',
    features: [
      'Clean catalog display for consumer electronic products.',
      'Side-by-side product comparison workflow.',
      'Intuitive interface for exploring detailed product specifications.',
    ],
    technologies: ['HTML', 'React.js', 'JavaScript'],
    liveUrl: 'https://jsssameer7.github.io/E-commerce-Product/',
    repoUrl: 'https://github.com/jsssameer7',
    statusLabel: 'Live Demo',
    accentHex: '#A78BFA',
    imagePath: electronicsImg,
    previewType: 'comparison',
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: 'diploma',
    period: 'Current · Academic Foundation',
    role: 'Diploma in Computer Science',
    context: 'Computer Science & Core Programming',
    description:
      'Building deep foundational proficiency across C, Java, and Python while studying core computing principles, algorithms, and software architecture.',
    highlights: ['Programming in C, Java & Python', 'Problem Solving & Logic', 'Software Fundamentals'],
  },
  {
    id: 'web-deployments',
    period: 'Project Milestone · Live Web Apps',
    role: 'Frontend & React.js Developer',
    context: '3 Publicly Deployed Web Applications',
    description:
      'Designed, built, and shipped responsive web platforms for e-commerce, agricultural support, and electronic product comparison using React.js and modern JavaScript.',
    highlights: ['E-Commerce Shopping Platform', 'Farmer Support Portal', 'Electronic Comparison Tool'],
  },
  {
    id: 'ams-fsd',
    period: 'Ongoing · Full Stack Initiative',
    role: 'Academic Management System (AMS)',
    context: 'Full Stack Development (FSD)',
    description:
      'Architecting a dedicated academic syllabus and subject-wise progress tracking system to help colleges organize and monitor curriculum milestones.',
    highlights: ['Syllabus Completion Tracking', 'Subject-Wise Progress Views', 'React.js + FSD Architecture'],
  },
  {
    id: 'career-goal',
    period: 'Next Horizon · Career Objective',
    role: 'Aspiring Software Engineer',
    context: 'Continuous Growth & Real-World Impact',
    description:
      'Focused on bridging strong computer science fundamentals with production-grade full stack engineering to craft reliable, user-friendly applications.',
    highlights: ['Learning by Building', 'Clean UI/UX Craft', 'Open Source Collaboration'],
  },
];
