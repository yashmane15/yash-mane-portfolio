import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import TiltCard from '../ui/TiltCard';
import { usePortfolioContent } from '../../context/PortfolioContentContext.jsx';

export default function Blogs() {
  const { content, source } = usePortfolioContent();
  const entries = (Array.isArray(content?.blogs) ? content.blogs : []).filter((entry) => entry.visible !== false).sort((a, b) => a.order - b.order);
  const articleUrl = (id) => source === 'DRAFT_PREVIEW' ? `/admin/preview/blog/${id}` : `/blog/${id}`;
  return <section id="blogs" className="py-20 px-4 md:px-10 relative overflow-hidden bg-transparent">
    <div className="container-custom mx-auto relative z-10">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
        <h4 className="font-mono text-sm text-muted tracking-widest uppercase"><span className="text-red">// 05</span> — LOGS</h4>
        <h2 className="text-3xl md:text-5xl font-bold text-accent">PERSONAL BLOGS</h2><div className="w-16 h-1 bg-red mt-4" />
      </motion.div>
      {!entries.length ? <p className="font-mono text-muted border border-border-strong p-6">NO_PUBLIC_LOGS</p> : <div className="grid md:grid-cols-2 gap-6">{entries.map((entry) =>
        <motion.div key={entry.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <TiltCard maxTilt={4} glare className="neo-card h-full p-5 md:p-8 bg-primary border-2 border-border-strong relative overflow-hidden" style={{ boxShadow: '6px 6px 0px var(--color-border-strong)', borderRadius: 0 }}>
            <div className="flex justify-between gap-3 mb-5"><span className="font-mono text-[9px] tracking-widest border border-red text-red px-2 py-1">[{entry.type}]</span><span className="font-mono text-[9px] text-muted">{entry.date}</span></div>
            <h3 className="text-xl md:text-2xl font-black font-mono uppercase mb-4 text-accent">{entry.title}</h3>
            {entry.authors.length > 0 && <p className="font-mono text-[9px] tracking-widest text-muted mb-3">{entry.authors.join(' / ')}</p>}
            <p className="font-mono text-sm leading-relaxed text-muted mb-7">{entry.summary}</p>
            <div className="mt-auto pt-5 border-t border-border-strong/30 flex flex-wrap gap-5"><Link to={articleUrl(entry.id)} className="font-mono text-[10px] tracking-widest text-red">READ_FULL_LOG →</Link>{entry.pdfUrl && <a href={entry.pdfUrl} target="_blank" rel="noreferrer" className="font-mono text-[10px] text-muted hover:text-red">OPEN_PDF ↗</a>}</div>
          </TiltCard>
        </motion.div>)}</div>}
      <p className="mt-10 font-mono text-[9px] text-muted opacity-50">LOG_STREAM_CONNECTED // {entries.length}_ENTRIES_LOADED</p>
    </div>
  </section>;
}
