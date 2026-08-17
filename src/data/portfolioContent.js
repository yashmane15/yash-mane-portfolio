import { normalizePortfolioContent } from './normalizePortfolioContent.js';

const legacyPortfolioContent = {
  identity: {
    name: 'Yash Mane',
    professionalTitle: 'Full-Stack Developer · AI Enthusiast',
    tagline: 'I build full-stack products, intelligent systems, and practical software for real-world problems.',
    bio: 'Final-year Computer Science Engineering student focused on full-stack development, Java, Data Structures & Algorithms, AI integrations, and placement preparation.',
    location: 'Mumbai, Maharashtra, India',
    educationStatus: 'Final-year Computer Science Engineering student',
    graduationYear: '2027',
    currentFocus: 'Building practical projects while strengthening full-stack development, Java, DSA, and AI integration skills.',
  },
  hero: {
    eyebrow: '// SYSTEM.INIT',
    title: 'YASH MANE',
    roleLine: 'JAVA · REACT · NODE.JS',
    primaryCtaLabel: 'EXPLORE_PROJECTS',
    primaryCtaUrl: '#projects',
    secondaryCtaLabel: 'REQUEST_RESUME',
  },
  social: {
    email: 'myash8268@gmail.com',
    github: 'https://github.com/yashmane15',
    linkedin: 'https://www.linkedin.com/in/yash-mane-21a81140a/',
    leetcode: 'https://leetcode.com/u/zJ6Eg6KP4R/',
    resumeUrl: '',
  },
  skillGroups: [
    { id: 'languages', title: 'Languages', order: 1, skills: ['Java', 'JavaScript', 'Python', 'C++', 'C'] },
    { id: 'frontend', title: 'Frontend & Design', order: 2, skills: ['React', 'HTML', 'CSS', 'Tailwind CSS', 'Redux Toolkit', 'Vite', 'Framer Motion'] },
    { id: 'backend', title: 'Backend & APIs', order: 3, skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT'] },
    { id: 'database', title: 'Database', order: 4, skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Prisma ORM'] },
    { id: 'ai-data', title: 'AI & Data', order: 5, skills: ['Gemini API', 'TF-IDF', 'Cosine Similarity', 'pandas', 'EDA', 'Data Visualization'] },
  ],
  projects: [
    { id: 'personal-finance-ai', visible: true, order: 1, title: 'Personal Finance Management System with AI Advisor', type: 'AI · FINTECH · FULL-STACK', status: 'IN DEVELOPMENT · FINAL YEAR PROJECT', year: '2026', summary: 'A full-stack platform for transactions, budgets, saving goals, financial analytics, a Financial Health Score, receipt OCR, and intelligent financial guidance.', description: 'Final-year personal finance platform currently in development.', technologies: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Gemini API', 'Tesseract.js'], highlights: ['Financial Health Score', 'Saving goals', 'Receipt OCR', 'AI advisor'], liveUrl: '', repositoryUrl: '' },
    { id: 'zepto-support', visible: true, order: 2, title: 'Zepto Support Ticket Intelligence', type: 'AI · SUPPORT AUTOMATION', status: 'HACKATHON PRESENTATION SHORTLIST', year: '2026', summary: 'Analyzes new tickets against resolved cases using TF-IDF, cosine similarity, confidence and agreement scoring, deterministic business rules, and human escalation.', description: 'DigiPlus IT Agentic AI Hackathon project shortlisted for the presentation round.', technologies: ['TF-IDF', 'Cosine Similarity', 'Top-K Retrieval', 'Gemini API', 'Human Review'], highlights: ['Confidence scoring', 'Agreement scoring', 'Human escalation'], liveUrl: 'https://zepto-support-manager.vercel.app/', repositoryUrl: 'https://github.com/yashmane15/zepto-support-manager' },
    { id: 'talentbridge', visible: true, order: 3, title: 'TalentBridge — Job Portal', type: 'FULL-STACK · MERN', status: 'FULL-STACK PROJECT', year: '', summary: 'A job portal connecting candidates and employers through authentication, job listings, application workflows, and profile management.', description: 'Full-stack MERN job portal.', technologies: ['React', 'Redux Toolkit', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB Atlas', 'JWT'], highlights: [], liveUrl: '', repositoryUrl: '' },
    { id: 'telco-churn', visible: true, order: 4, title: 'Telco Customer Churn Analytics', type: 'DATA ANALYTICS', status: '7,043 CUSTOMER RECORDS', year: '', summary: 'Data cleaning and exploratory analysis focused on customer behavior patterns, churn drivers, and actionable retention insights.', description: 'Customer churn exploratory data analysis.', technologies: ['Python', 'pandas', 'EDA', 'Data Visualization'], highlights: [], liveUrl: '', repositoryUrl: 'https://github.com/yashmane15/Telco-Customer-Churn-Analytics' },
  ],
  journey: [
    { id: 'finance-2026', visible: true, order: 1, year: '2026', title: 'Personal Finance Management System', subtitle: 'Final Year Project', description: 'Building a full-stack finance platform with budgets, goals, analytics, receipt OCR, a Financial Health Score, and an AI advisor.', type: 'project' },
    { id: 'hackathon-2026', visible: true, order: 2, year: '2026', title: 'DigiPlus IT Agentic AI Hackathon', subtitle: 'Zepto Support Ticket Intelligence', description: 'Shortlisted for the presentation round with an intelligent support workflow using retrieval, confidence scoring, business rules, and human escalation.', type: 'achievement' },
    { id: 'oracle-2025', visible: true, order: 3, year: '2025', title: 'Oracle Cloud Infrastructure AI Foundations Associate', subtitle: 'Oracle Certification', description: 'Earned the Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate credential.', type: 'certification' },
    { id: 'education-2027', visible: true, order: 4, year: '2023–2027', title: 'B.Tech — Computer Science Engineering', subtitle: 'Final Year · Graduation 2027', description: 'Pursuing Computer Science Engineering with a focus on software development, problem solving, and practical full-stack and AI projects.', type: 'education' },
  ],
  achievements: [
    { id: 'oracle-ai', visible: true, order: 1, title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate', issuer: 'Oracle', year: '2025', description: 'AI Foundations Associate credential.' },
    { id: 'zepto-shortlist', visible: true, order: 2, title: 'DigiPlus IT Agentic AI Hackathon', issuer: 'DigiPlus IT', year: '2026', description: 'Zepto Support Ticket Intelligence shortlisted for the presentation round.' },
  ],
  blogs: [
    { id: 'personal-finance-management-ai-advisor', visible: true, order: 1, type: 'RESEARCH_PAPER', category: 'Research Paper', title: 'PERSONAL FINANCE MANAGEMENT SYSTEM WITH AI ADVISOR', summary: 'A web-based personal finance system combining automated expense tracking, budget planning, investment management, analytics, and machine-learning-assisted financial insights.', authors: ['Karan Kami', 'Yash Mane', 'Aryan Pal'], institution: 'Thakur College of Engineering and Technology · Computer Engineering', date: '', pdfUrl: '/personal-finance-management-ai-advisor-research.pdf', sections: [
      { id: 'overview', heading: 'Overview', body: 'The paper presents a web-based Personal Finance Management System that brings expense tracking, income management, budgets, investments, analytics, and machine-learning-assisted guidance into one responsive application.' },
      { id: 'objective', heading: 'Objective', body: 'The objective is to help individuals organise day-to-day finances, identify spending patterns, stay within category-based budgets, and make better-informed financial decisions.' },
      { id: 'proposed-system', heading: 'Proposed System', body: 'The proposed platform records transactions and income, classifies expenses, monitors budgets, tracks investment portfolios, visualises financial trends, and issues alerts.' },
      { id: 'architecture', heading: 'Architecture', body: 'The system uses a responsive React presentation layer, an application layer for authentication and business rules, and data and analytics services for persistence, analysis, and forecasting.' },
      { id: 'modules', heading: 'Modules', body: 'Core modules cover authentication, expense tracking, budget planning, income management, analytics, investment tracking, and notifications.' },
      { id: 'technology', heading: 'Technology', body: 'The proposed technology stack includes React, Redux, Tailwind CSS, Node.js, Express, REST APIs, MySQL, JWT, OAuth, bcrypt, Python, and pandas.' },
      { id: 'evaluation', heading: 'Evaluation & Findings', body: 'The paper evaluates functional coverage, performance, spending behaviour, financial self-efficacy, and automated categorisation accuracy. The reported results belong to the paper authors.' },
      { id: 'discussion', heading: 'Discussion', body: 'The findings support low-effort automation and timely feedback while noting the importance of manual correction, consent, secure design, and independent security review.' },
      { id: 'conclusion', heading: 'Conclusion', body: 'The research concludes that a unified platform can combine transaction processing, budgeting, savings, income tracking, portfolio monitoring, and machine-learning analysis in a practical workflow.' },
      { id: 'future-scope', heading: 'Future Scope', body: 'Future directions include open-banking feeds, natural-language financial queries, expanded investment assistance, and longer-term studies.' },
    ] },
  ],
  github: { username: 'yashmane15', profileUrl: 'https://github.com/yashmane15', showLiveStats: true },
  terminal: { skillsLabel: "YASH MANE'S SKILLS", projectsLabel: "YASH MANE'S PROJECTS", statusText: 'Building & Learning' },
  toraKnowledge: { enabled: true, additionalVerifiedFacts: [] },
};

export const staticPortfolioContent = normalizePortfolioContent(legacyPortfolioContent);
