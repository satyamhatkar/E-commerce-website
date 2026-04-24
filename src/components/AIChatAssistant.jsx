import React, { useState } from 'react';
import { MessageSquare, Send, X, Bot, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AIChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: '👋 Hi! I\'m your ShopNest assistant. Need help finding something?' }
  ]);
  const [input, setInput] = useState('');

  const send = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: 'user', text: input }]);
    setInput('');
    // Mock response
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'bot', text: 'I can help you find the best tech and fashion deals! Try searching for "iPhone" or "Adidas".' }]);
    }, 1000);
  };

  return (
    <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 1000 }}>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            style={{
              position: 'absolute', bottom: '5rem', right: 0,
              width: '350px', backgroundColor: 'var(--c-card)',
              borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)',
              border: '1px solid var(--c-border)', overflow: 'hidden',
              display: 'flex', flexDirection: 'column'
            }}
          >
            <div style={{ padding: '1rem', background: 'var(--c-primary)', color: 'white', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Bot size={20} className="text-accent" style={{ color: 'var(--c-accent)' }} />
              <div>
                <h4 style={{ fontSize: '0.875rem', fontWeight: '800' }}>ShopNest AI</h4>
                <p style={{ fontSize: '0.65rem', opacity: 0.7 }}>Powered by Claude</p>
              </div>
              <button onClick={() => setIsOpen(false)} style={{ marginLeft: 'auto', color: 'white' }}>
                <X size={20} />
              </button>
            </div>

            <div style={{ height: '300px', overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {messages.map((msg, i) => (
                <div key={i} style={{
                  alignSelf: msg.role === 'bot' ? 'flex-start' : 'flex-end',
                  backgroundColor: msg.role === 'bot' ? 'var(--c-bg)' : 'var(--c-accent)',
                  color: msg.role === 'bot' ? 'var(--c-text)' : 'var(--c-primary)',
                  padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)',
                  fontSize: '0.8125rem', maxWidth: '85%', fontWeight: msg.role === 'user' ? '600' : '400'
                }}>
                  {msg.text}
                </div>
              ))}
            </div>

            <div style={{ padding: '1rem', borderTop: '1px solid var(--c-border)', display: 'flex', gap: '0.5rem' }}>
              <input 
                type="text" 
                placeholder="Ask AI Assistant..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && send()}
                style={{ flex: 1, padding: '0.6rem 1rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--c-border)', outline: 'none', fontSize: '0.8125rem' }}
              />
              <button 
                onClick={send}
                style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-primary)', width: '2.5rem', height: '2.5rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '3.5rem', height: '3.5rem', borderRadius: '50%',
          backgroundColor: 'var(--c-accent)', color: 'var(--c-primary)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: 'var(--shadow-lg)', border: 'none'
        }}
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.button>
    </div>
  );
}
