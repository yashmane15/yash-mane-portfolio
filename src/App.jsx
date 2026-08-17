import { useState, Component } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import ResumeRedirect from './components/features/ResumeRedirect.jsx';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/layout/Header.jsx';
import Hero from './components/sections/Hero.jsx';
import Projects from './components/sections/Projects.jsx';
import TerminalFeature from './components/features/TerminalFeature.jsx';
import FloatingTerminal from './components/features/FloatingTerminal.jsx';
import ChatAssistant from './components/features/ChatAssistant.jsx';
import Skills from './components/sections/Skills.jsx';
import GithubStats from './components/features/GithubStats.jsx';
import Education from './components/sections/Education.jsx';
import MusicPlayer from './components/features/MusicPlayer.jsx';
import Blogs from './components/sections/Blogs.jsx';
import BlogPost from './components/sections/BlogPost.jsx';
import Contact from './components/sections/Contact.jsx';
import Footer from './components/layout/Footer.jsx';
import Loader from './components/features/Loader.jsx';
import AnimatedBackground from './components/effects/AnimatedBackground.jsx';
import CursorBubble from './components/effects/CursorBubble.jsx';
import SmoothScroll from './components/effects/SmoothScroll.jsx';
import SoundEffects from './components/effects/SoundEffects.jsx';
import SectionDivider from './components/ui/SectionDivider.jsx';
import HoverImageLinks from './components/ui/HoverImageLinks.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import NotFound from './components/sections/NotFound.jsx';
import AdminLogin from './components/admin/AdminLogin.jsx';
import AdminDashboard from './components/admin/AdminDashboard.jsx';
import AdminPreview from './components/admin/AdminPreview.jsx';
import AuthGuard from './components/admin/AuthGuard.jsx';
import { PortfolioContentProvider } from './context/PortfolioContentContext.jsx';

/* ── Error Boundary ── */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    console.error('Portfolio render error:', {
      name: error?.name,
      message: error?.message,
      componentStack: info?.componentStack,
    });
  }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#0a0a0a', color: '#ff3333', fontFamily: 'monospace', padding: '2rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>// SYSTEM_FAULT</h1>
          <p style={{ color: '#888', maxWidth: '400px' }}>Something went wrong. Please reload the page.</p>
          <button onClick={() => window.location.reload()} style={{ marginTop: '1.5rem', padding: '0.75rem 2rem', background: '#ff3333', color: '#fff', border: 'none', cursor: 'pointer', fontFamily: 'monospace', fontWeight: 'bold', letterSpacing: '0.1em' }}>RELOAD</button>
        </div>
      );
    }
    return this.props.children;
  }
}

const PortfolioPage = ({ preview = false }) => {
  const [loading, setLoading] = useState(true);

  const page = (
    <AnimatePresence>
      {loading ? <Loader key="loader" onComplete={() => setLoading(false)} /> : (
        <motion.div key="app" id="main-portfolio-wrapper" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="bg-primary text-accent min-h-screen relative z-0">
          <SmoothScroll /><AnimatedBackground /><Header /><main><Hero /><SectionDivider /><Skills /><SectionDivider /><Projects /><SectionDivider /><GithubStats /><SectionDivider /><Education /><SectionDivider /><HoverImageLinks /><SectionDivider /><Blogs /><SectionDivider /><Contact /></main><Footer /><TerminalFeature /><FloatingTerminal /><ChatAssistant /><MusicPlayer /><CursorBubble /><SoundEffects />
        </motion.div>
      )}
    </AnimatePresence>
  );
  return preview ? <AdminPreview>{page}</AdminPreview> : <PortfolioContentProvider>{page}</PortfolioContentProvider>;
};

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/resume" element={<ResumeRedirect />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AuthGuard><AdminDashboard /></AuthGuard>} />
        <Route path="/admin/preview" element={<AuthGuard><PortfolioPage preview /></AuthGuard>} />
        <Route path="/admin/preview/blog/:id" element={<AuthGuard><AdminPreview><BlogPost /></AdminPreview></AuthGuard>} />
        <Route 
          path="/blog/:id" 
          element={
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <PortfolioContentProvider><BlogPost /></PortfolioContentProvider>
            </motion.div>
          } 
        />
        <Route
          path="/"
          element={<PortfolioPage />}
        />
        <Route 
          path="*" 
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <NotFound />
            </motion.div>
          } 
        />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <ThemeProvider>
      <Router>
        <AnimatedRoutes />
      </Router>
    </ThemeProvider>
  );
}

const AppWithBoundary = () => (
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);

export default AppWithBoundary;
