import React, { useState } from 'react';
import { X, Mail, Lock, User, Globe, ArrowRight, Sparkles } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import styles from './AuthModal.module.css';
import { motion, AnimatePresence } from 'framer-motion';

export default function AuthModal() {
  const { state, dispatch } = useShop();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  if (!state.isAuthOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate login/signup
    const user = {
      name: isLogin ? (formData.email.split('@')[0] || 'Guest') : formData.name,
      email: formData.email,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + formData.email
    };
    dispatch({ type: 'LOGIN', payload: user });
  };

  return (
    <div className={styles.overlay} onClick={() => dispatch({ type: 'TOGGLE_AUTH' })}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className={styles.modal} 
        onClick={e => e.stopPropagation()}
      >
        <button className={styles.closeBtn} onClick={() => dispatch({ type: 'TOGGLE_AUTH' })}>
          <X size={20} />
        </button>

        <div className={styles.content}>
          <div className={styles.header}>
            <div className={styles.logo}>
              <Sparkles size={24} className="text-accent" style={{ color: 'var(--c-accent)' }} />
            </div>
            <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
            <p>Join the elite shopping experience at ShopNest.</p>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            {!isLogin && (
              <div className={styles.inputGroup}>
                <label><User size={16} /> Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  required 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
              </div>
            )}
            <div className={styles.inputGroup}>
              <label><Mail size={16} /> Email Address</label>
              <input 
                type="email" 
                placeholder="hello@example.com" 
                required 
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div className={styles.inputGroup}>
              <label><Lock size={16} /> Password</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                required 
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
              />
            </div>

            {isLogin && (
              <div className={styles.forgot}>
                <a href="#">Forgot password?</a>
              </div>
            )}

            <button type="submit" className={styles.submitBtn}>
              {isLogin ? 'Sign In' : 'Sign Up'} <ArrowRight size={18} />
            </button>
          </form>

          <div className={styles.divider}>
            <span>or continue with</span>
          </div>

          <div className={styles.socials}>
            <button className={styles.socialBtn}>
              <Globe size={20} />
            </button>
            <button className={styles.socialBtn}>
              <Globe size={20} />
            </button>
          </div>

          <p className={styles.switch}>
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
