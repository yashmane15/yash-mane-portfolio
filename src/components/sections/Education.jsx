import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import ScrollReveal from '../ui/ScrollReveal';
import StaggerReveal from '../ui/StaggerReveal';
import TextReveal from '../ui/TextReveal';
import { usePortfolioContent } from '../../context/PortfolioContentContext.jsx';

const staticTimelineData = [
  { year: '2026', title: 'Personal Finance Management System', subtitle: 'Final Year Project', description: 'Building a full-stack finance platform with budgets, goals, analytics, receipt OCR, a Financial Health Score, and an AI advisor.', type: 'project' },
  { year: '2026', title: 'DigiPlus IT Agentic AI Hackathon', subtitle: 'Zepto Support Ticket Intelligence', description: 'Shortlisted for the presentation round with an intelligent support workflow using retrieval, confidence scoring, business rules, and human escalation.', type: 'achievement' },
  { year: '2025', title: 'Oracle Cloud Infrastructure AI Foundations Associate', subtitle: 'Oracle Certification', description: 'Earned the Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate credential.', type: 'certification' },
  { year: 'ONGOING', title: 'Software Development Journey', subtitle: 'Full-Stack · Java · DSA · AI', description: 'Building practical projects while strengthening full-stack development, Java, Data Structures and Algorithms, and AI integration skills.', type: 'milestone' },
  { year: '2023–2027', title: 'B.Tech — Computer Science Engineering', subtitle: 'Final Year · Graduation 2027', description: 'Pursuing Computer Science Engineering with a focus on software development, problem solving, and practical full-stack and AI projects.', type: 'education' },
];

const Education = () => {
  const { content } = usePortfolioContent();
  const timelineData = (content?.journey || staticTimelineData).filter((item) => item.visible !== false).sort((a, b) => (a.order || 0) - (b.order || 0));
  const achievements = (content?.achievements || []).filter((item) => item.visible !== false).sort((a, b) => a.order - b.order);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section id="education" className="section-padding bg-transparent relative">
      <div className="container-custom" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="mb-12 md:mb-16">
          <ScrollReveal delay={0}><h4 className="font-mono text-sm text-muted mb-2 tracking-widest uppercase"><span className="text-red">// 04</span> — DEVELOPMENT JOURNEY</h4><h2 className="text-3xl md:text-4xl font-bold mb-4 text-accent"><TextReveal text="MY JOURNEY" delay={0.2} /></h2><div className="w-16 h-[2px] bg-red opacity-60" /></ScrollReveal>
        </motion.div>
        <div className="flex flex-col lg:flex-row gap-12 items-start max-w-7xl mx-auto relative">
          <div className="w-full lg:w-5/12 shrink-0 lg:sticky lg:top-24 h-[60vh] lg:h-[80vh] overflow-hidden border-4 border-border-strong p-2 bg-primary group shadow-[8px_8px_0px_var(--color-border-strong)] hover:shadow-[12px_12px_0px_var(--color-red)] hover:border-red transition-all" data-cursor-text="YASH MANE">
            <div className="w-full h-full relative overflow-hidden bg-black">
              <motion.div style={{ scale }} className="w-full h-full bg-gradient-to-br from-red/20 via-primary to-accent/10 flex flex-col items-center justify-center text-center px-8"><span className="font-mono text-[10px] tracking-[0.4em] text-red mb-5">PORTRAIT ASSET PENDING</span><span className="text-5xl md:text-7xl font-black tracking-tighter text-accent">YASH<br />MANE</span><span className="font-mono text-xs tracking-widest text-muted mt-5">MUMBAI · INDIA</span></motion.div>
              <div className="absolute inset-0 bg-red/10 opacity-0 group-hover:opacity-100 transition-opacity mix-blend-color" />
              <div className="absolute top-4 right-4 bg-primary/90 px-3 py-1 text-[10px] font-mono border border-border-strong text-muted tracking-widest hidden md:block">SYS.ADMIN_YM</div>
              <div className="absolute bottom-4 left-4 bg-primary/90 px-3 py-1 text-[10px] font-mono border border-border-strong text-muted tracking-widest">CSE · 2027</div>
            </div>
          </div>
          <div className="flex-grow w-full lg:w-7/12 relative pl-4 md:pl-10">
            <div className="absolute left-[29px] top-2 bottom-0 w-[1px] bg-red/20" />
            <StaggerReveal staggerDelay={0.12} direction="left" className="space-y-8">
              {timelineData.map((item) => <div key={item.title} className="relative flex gap-6 md:gap-8 min-h-[80px]"><div className="relative z-10 flex-shrink-0 mt-1.5 ml-[21px]"><div className="w-4 h-4 border border-red flex items-center justify-center"><div className="w-2 h-2 bg-red" /></div></div><div className="flex-grow pb-6 border-b-2 border-border-strong"><div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-3"><h3 className="text-lg md:text-xl font-bold text-light uppercase">{item.title}</h3><span className="px-2 py-1 text-[10px] font-mono border-2 border-red text-red font-bold w-fit">{item.year}</span></div><h4 className="text-sm font-mono text-muted mb-3 font-semibold uppercase">{item.subtitle}</h4><p className="text-muted text-sm leading-relaxed max-w-2xl">{item.description}</p></div></div>)}
            </StaggerReveal>
            {achievements.length > 0 && <div className="mt-14"><h3 className="font-mono text-sm tracking-widest text-red mb-5">// ACHIEVEMENTS</h3><div className="grid sm:grid-cols-2 gap-4">{achievements.map((item)=><article key={item.id} className="border-2 border-border-strong p-4 shadow-[4px_4px_0px_var(--color-red)]"><div className="flex justify-between gap-3"><h4 className="font-bold text-accent">{item.title}</h4><span className="font-mono text-xs text-red">{item.year}</span></div><p className="font-mono text-xs text-muted mt-2">{item.issuer}</p><p className="text-sm text-muted mt-3">{item.description}</p></article>)}</div></div>}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
