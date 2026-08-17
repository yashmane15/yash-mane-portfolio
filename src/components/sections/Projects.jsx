import { motion } from 'framer-motion';
import ScrollReveal from '../ui/ScrollReveal';
import TextReveal from '../ui/TextReveal';
import HorizontalScroll from '../ui/HorizontalScroll';
import ScrollPanel from '../ui/ScrollPanel';
import { usePortfolioContent } from '../../context/PortfolioContentContext.jsx';

const staticProjects = [
  {
    title: 'Personal Finance Management System with AI Advisor',
    type: 'AI · FINTECH · FULL-STACK',
    status: 'IN DEVELOPMENT · FINAL YEAR PROJECT',
    description: 'A full-stack platform for transactions, budgets, saving goals, financial analytics, a Financial Health Score, receipt OCR, and intelligent financial guidance.',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Gemini API', 'Tesseract.js'],
  },
  {
    title: 'Zepto Support Ticket Intelligence',
    type: 'AI · SUPPORT AUTOMATION',
    status: 'HACKATHON PRESENTATION SHORTLIST',
    description: 'Analyzes new tickets against resolved cases using TF-IDF, cosine similarity, confidence and agreement scoring, deterministic business rules, and human escalation.',
    tech: ['TF-IDF', 'Cosine Similarity', 'Top-K Retrieval', 'Gemini API', 'Human Review'],
    githubLink: 'https://github.com/yashmane15/zepto-support-manager',
    liveLink: 'https://zepto-support-manager.vercel.app/',
  },
  {
    title: 'TalentBridge — Job Portal',
    type: 'FULL-STACK · MERN',
    status: 'FULL-STACK PROJECT',
    description: 'A job portal connecting candidates and employers through authentication, job listings, application workflows, and profile management.',
    tech: ['React', 'Redux Toolkit', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB Atlas', 'JWT'],
  },
  {
    title: 'Telco Customer Churn Analytics',
    type: 'DATA ANALYTICS',
    status: '7,043 CUSTOMER RECORDS',
    description: 'Data cleaning and exploratory analysis focused on customer behavior patterns, churn drivers, and actionable retention insights.',
    tech: ['Python', 'pandas', 'EDA', 'Data Visualization'],
    githubLink: 'https://github.com/yashmane15/Telco-Customer-Churn-Analytics',
  },
];

const Projects = () => {
  const { content } = usePortfolioContent();
  const projects = (content?.projects || staticProjects).filter((project) => project.visible !== false).sort((a, b) => (a.order || 0) - (b.order || 0)).map((project) => ({ ...project, description: project.summary || project.description, tech: project.technologies || project.tech, githubLink: project.repositoryUrl || project.githubLink, liveLink: project.liveUrl || project.liveLink }));
  return (
  <section id="projects" className="relative">
    <div className="section-padding pb-0 bg-transparent relative z-10">
      <div className="container-custom">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="mb-12 md:mb-16">
          <ScrollReveal delay={0}>
            <div className="flex items-center gap-4 mb-2"><div className="w-8 h-[1px] bg-red opacity-70" /><h4 className="font-mono text-sm text-muted tracking-widest uppercase"><span className="text-red">// 02</span> — PORTFOLIO</h4></div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-accent"><TextReveal text="FEATURED PROJECTS" delay={0.2} /></h2>
            <div className="w-16 h-[4px] mb-6 bg-red" />
            <p className="text-muted max-w-2xl text-lg hidden md:block">Scroll down to explore — each project slides in horizontally.</p>
          </ScrollReveal>
        </motion.div>
      </div>
    </div>

    <HorizontalScroll panelCount={projects.length + 1}>
      {projects.map((project, idx) => (
        <ScrollPanel key={project.title}>
          <div className="w-full h-full flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 px-6 md:px-20 lg:px-32">
            <motion.div initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7 }} className="w-full md:w-1/2 relative">
              <div className="aspect-video border-4 border-border-strong p-1 shadow-[6px_6px_0px_var(--color-border-strong)] bg-primary overflow-hidden" data-cursor-text="EXPLORE">
                <div className="w-full h-full bg-gradient-to-br from-red/25 via-primary to-accent/10 flex flex-col items-center justify-center px-8 text-center">
                  <span className="text-[10px] font-mono tracking-[0.25em] text-red mb-4">{project.type}</span>
                  <span className="text-xl md:text-3xl font-black uppercase text-accent">{project.title}</span>
                  <span className="mt-5 text-[10px] font-mono tracking-widest text-muted border border-border-strong px-3 py-1">{project.status}</span>
                </div>
              </div>
              <div className="absolute -top-4 -left-4 w-12 h-12 flex items-center justify-center font-mono text-sm font-bold border-2 border-border-strong bg-red text-white">{String(idx + 1).padStart(2, '0')}</div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, delay: 0.15 }} className="w-full md:w-1/2 flex flex-col gap-6">
              <h3 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-accent leading-none">{project.title}</h3>
              <p className="text-muted leading-relaxed max-w-xl">{project.description}</p>
              <div className="flex flex-wrap gap-2">{project.tech.map(tech => <span key={tech} className="text-[10px] py-1 px-2 border border-red font-mono uppercase tracking-[0.15em] text-red bg-red/10">{tech}</span>)}</div>
              <div className="flex gap-4 mt-2">
                {project.githubLink && <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="text-sm font-mono text-muted hover:text-accent border-b border-border-strong hover:border-accent pb-1">Source</a>}
                {project.liveLink && <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="text-sm font-mono text-muted hover:text-red border-b border-border-strong hover:border-red pb-1">Live Demo</a>}
              </div>
            </motion.div>
          </div>
        </ScrollPanel>
      ))}
      <ScrollPanel>
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col items-center justify-center text-center gap-8 px-6">
          <div className="w-20 h-20 border-2 border-red flex items-center justify-center"><span className="text-red text-4xl font-mono">+</span></div>
          <h3 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tighter text-accent">More Projects<br />Coming Soon</h3>
          <p className="text-muted font-mono text-sm max-w-md">Always building practical full-stack products and intelligent software experiments.</p>
          <a href={content.github.profileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-red text-red font-mono text-sm uppercase tracking-widest hover:bg-red hover:text-white transition-all">View All on GitHub</a>
        </motion.div>
      </ScrollPanel>
    </HorizontalScroll>
  </section>
  );
};

export default Projects;
