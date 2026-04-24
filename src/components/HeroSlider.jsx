import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/products';
import styles from './HeroSlider.module.css';
import { motion, AnimatePresence } from 'framer-motion';

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  const prev = () => setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className={styles.hero}>
      <div 
        className={styles.slider} 
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {HERO_SLIDES.map((slide) => (
          <div key={slide.id} className={styles.slide}>
            <img src={slide.img} alt={slide.title} className={styles.slideImg} />
            <div className={styles.overlay}></div>
            <div className={styles.content}>
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className={styles.badge}
              >
                {slide.badge}
              </motion.span>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className={styles.title}
              >
                {slide.title}
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className={styles.subtitle}
              >
                {slide.subtitle}
              </motion.p>
              <motion.button 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={styles.btn}
                onClick={() => document.getElementById('products-grid')?.scrollIntoView({ behavior: 'smooth' })}
              >
                {slide.btnText} <ArrowRight size={18} />
              </motion.button>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.controls}>
        <button className={styles.controlBtn} onClick={prev}>
          <ChevronLeft size={24} />
        </button>
        <button className={styles.controlBtn} onClick={next}>
          <ChevronRight size={24} />
        </button>
      </div>

      <div className={styles.dots}>
        {HERO_SLIDES.map((_, i) => (
          <div 
            key={i} 
            className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </section>
  );
}
