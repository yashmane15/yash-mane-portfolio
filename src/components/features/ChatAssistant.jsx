import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MAX_PROMPT_LENGTH = 600;
const MAX_HISTORY_MESSAGES = 8;
const VERIFIED_LINKS = new Set([
  'https://github.com/yashmane15',
  'https://www.linkedin.com/in/yash-mane-21a81140a/',
  'https://github.com/yashmane15/zepto-support-manager',
  'https://zepto-support-manager.vercel.app/',
  'https://github.com/yashmane15/Telco-Customer-Churn-Analytics',
]);

const SafeMessage = ({ text }) => {
  const parts = text.split(/(https?:\/\/[^\s]+)/g);
  return parts.map((part, index) => {
    const cleanUrl = part.replace(/[.,)]+$/, '');
    if (VERIFIED_LINKS.has(cleanUrl)) {
      const suffix = part.slice(cleanUrl.length);
      return <span key={`${cleanUrl}-${index}`}><a href={cleanUrl} target="_blank" rel="noopener noreferrer" className="text-red underline hover:text-accent">{cleanUrl}</a>{suffix}</span>;
    }
    return <span key={index}>{part}</span>;
  });
};

export default function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'INITIATING SYSTEM... Hello! I am TORA, Yash Mane\'s AI portfolio assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const SUGGESTIONS = [
    "What's your tech stack?",
    "Tell me about your projects.",
    "Who are you, Tora?",
    "Why are you called Tora?",
    "Are you open to work?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  useEffect(() => {
    const handleOpenTora = () => {
      setIsOpen(true);
    };
    window.addEventListener('open-tora', handleOpenTora);
    return () => window.removeEventListener('open-tora', handleOpenTora);
  }, []);

  useEffect(() => {
    if (!sessionStorage.getItem('toraTooltipShown')) {
      setShowTooltip(true);
      sessionStorage.setItem('toraTooltipShown', 'true');
      
      const timer = setTimeout(() => setShowTooltip(false), 8000);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const wrapper = document.getElementById('main-portfolio-wrapper');
    const header = document.getElementById('main-header');
    
    if (wrapper && header) {
      wrapper.style.transition = 'padding-right 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      header.style.transition = 'right 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      
      if (isOpen && window.innerWidth >= 768) {
        // md:w-96 is 384px
        wrapper.style.paddingRight = '384px';
        header.style.right = '384px';
      } else {
        wrapper.style.paddingRight = '0px';
        header.style.right = '0px';
      }
    }
  }, [isOpen]);

  const handleSend = async (e, forcedInput = null) => {
    if (e) e.preventDefault();
    
    if (isTyping) return;
    const userMsg = (forcedInput ?? input).trim();
    if (!userMsg) return;
    if (userMsg.length > MAX_PROMPT_LENGTH) {
      setMessages(prev => [...prev, { role: 'bot', text: `Please keep messages to ${MAX_PROMPT_LENGTH} characters or fewer.` }]);
      return;
    }

    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const history = messages
        .filter((message) => message.role === 'user' || message.role === 'bot')
        .slice(-MAX_HISTORY_MESSAGES)
        .map((message) => ({ role: message.role === 'bot' ? 'assistant' : 'user', text: message.text }));
      const response = await fetch('/api/tora', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg, history }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || typeof data.reply !== 'string') throw new Error(data.error || `Request failed with status ${response.status}`);
      setMessages(prev => [...prev, { role: 'bot', text: data.reply.trim() }]);
    } catch (error) {
      console.error('TORA request failed:', error);
      setMessages(prev => [...prev, { role: 'bot', text: 'TORA is temporarily unavailable. Please try again.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed top-0 right-0 h-screen z-50 pointer-events-none">
      
      {/* Tooltip */}
      <AnimatePresence>
        {!isOpen && showTooltip && (
          <motion.div 
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="absolute top-1/2 -translate-y-1/2 right-20 mr-2 pointer-events-none whitespace-nowrap hidden md:block"
          >
            <span className="font-mono text-[10px] sm:text-xs tracking-widest text-muted font-bold uppercase bg-primary px-2 py-1 border-2 border-border-strong shadow-[-4px_4px_0px_var(--color-border-strong)]">
              Interact with Tora <span className="text-red ml-1">→</span>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
 
      {/* Cyberpunk Side-Tab Toggle Button */}
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          setShowTooltip(false);
        }}
        className={`absolute top-1/2 -translate-y-1/2 right-0 bg-primary border-y-2 border-l-2 border-border-strong flex flex-col items-center justify-center py-4 md:py-6 px-2 md:px-3 transition-all duration-300 z-40 hover:bg-red group pointer-events-auto ${isOpen ? 'translate-x-full opacity-0' : 'translate-x-0 opacity-100 shadow-[-4px_4px_0px_var(--color-border-strong)] hover:-translate-x-1 hover:shadow-[-8px_4px_0px_var(--color-border-strong)]'}`}
        title="Ask Tora"
        aria-label="Open TORA AI portfolio assistant"
      >
        <img 
          src="/tora-full.png" 
          alt="TORA tiger assistant" 
          className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover object-[50%_34%] mb-3 md:mb-4 transition-all border border-border-strong group-hover:scale-105" 
        />
        <div 
          className="font-mono text-xs md:text-sm font-bold tracking-widest text-accent group-hover:text-white transition-colors uppercase"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          Ask Tora
        </div>
      </button>
 
      {/* Main Drawer Frame */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={
              typeof window !== 'undefined' && window.innerWidth < 768
                ? { duration: 0.25, ease: 'easeOut' }
                : { type: 'spring', damping: 25, stiffness: 150 }
            }
            className="absolute right-0 top-0 w-full sm:w-96 bg-primary border-l-2 border-border-strong flex flex-col shadow-none sm:shadow-[-12px_0px_0px_var(--color-border-strong)] overflow-hidden pointer-events-auto h-screen"
          >
            {/* CRT Scanline Overlay */}
            <div 
              className="absolute inset-0 pointer-events-none opacity-20 z-0" 
              style={{
                backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))',
                backgroundSize: '100% 4px, 3px 100%'
              }}
            />

            {/* Header */}
            <div className="bg-border-strong text-primary p-4 flex justify-between items-center font-mono text-sm font-bold tracking-widest relative z-10 border-b-2 border-border-strong">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-red rounded-full animate-pulse shadow-[0_0_8px_var(--color-red)]"></span>
                <span>TORA // ONLINE</span>
                <span className="hidden sm:inline text-[9px] text-muted ml-2">AI PORTFOLIO ASSISTANT</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-1.5 bg-red text-white hover:bg-primary hover:text-border-strong transition-all px-3 py-1 border-2 border-white hover:border-border-strong font-mono text-xs font-bold shadow-[-2px_2px_0px_white] hover:shadow-[-2px_2px_0px_var(--color-border-strong)]"
              >
                <span>CLOSE</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 font-mono text-xs relative z-10">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div 
                    className={`max-w-[85%] p-3 ${
                      msg.role === 'user' 
                        ? 'bg-accent text-primary' 
                        : 'bg-red/10 border-l-2 border-red text-light shadow-[4px_4px_0px_var(--color-border-strong)]'
                    }`}
                  >
                    <div className="opacity-60 text-[10px] mb-1">{msg.role === 'user' ? 'USR_CMD>' : 'TORA_SYS>'}</div>
                    <div className="leading-relaxed whitespace-pre-wrap"><SafeMessage text={msg.text} /></div>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="max-w-[85%] p-3 bg-red/10 border-l-2 border-red text-light shadow-[4px_4px_0px_var(--color-border-strong)]">
                    <div className="opacity-60 text-[10px] mb-1">{"TORA_SYS>"}</div>
                    <div className="flex items-center gap-1 h-4">
                      <span className="w-1.5 h-1.5 bg-red animate-bounce rounded-full" style={{ animationDelay: '0ms' }}></span>
                      <span className="w-1.5 h-1.5 bg-red animate-bounce rounded-full" style={{ animationDelay: '150ms' }}></span>
                      <span className="w-1.5 h-1.5 bg-red animate-bounce rounded-full" style={{ animationDelay: '300ms' }}></span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions */}
            {messages.length < 6 && !isTyping && (
              <div className="flex flex-wrap gap-2 px-4 pb-4 font-mono text-[10px] relative z-10 mt-auto">
                {SUGGESTIONS.map((s, i) => (
                  <button 
                    key={i} 
                    onClick={() => handleSend(null, s)}
                    className="bg-primary border-2 border-border-strong text-muted px-2 py-1.5 md:hover:bg-red md:hover:text-white md:hover:border-red md:hover:-translate-y-0.5 md:hover:shadow-[2px_2px_0px_var(--color-red)] active:bg-red active:text-white active:border-red transition-all text-left"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input Form */}
            <form onSubmit={handleSend} className="border-t-2 border-border-strong p-4 flex gap-2 bg-primary relative z-10 pb-6">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={MAX_PROMPT_LENGTH}
                placeholder="EXECUTE COMMAND..."
                className="flex-1 bg-transparent border-2 border-border-strong p-3 font-mono text-xs text-light focus:outline-none focus:border-red focus:shadow-[2px_2px_0px_var(--color-red)] transition-all"
              />
              <button 
                type="submit"
                disabled={!input.trim() || isTyping}
                className="bg-red text-primary px-5 font-mono text-xs font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-light hover:shadow-[4px_4px_0px_var(--color-border-strong)] transition-all border-2 border-transparent hover:border-border-strong"
              >
                SEND
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
