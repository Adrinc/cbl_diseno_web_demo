import React from 'react';
import { motion } from 'framer-motion';
import styles from '../css/demoHero.module.css';

const DemoHero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <motion.h1 
            className={styles.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Motor de Diseños Web Dinámico
          </motion.h1>
          
          <motion.p 
            className={styles.subtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Explora cómo adaptamos diseños profesionales a diferentes industrias y estilos visuales. 
            <br />
            <strong>3 Industrias × 3 Estilos = Infinitas Posibilidades</strong>
          </motion.p>

          <motion.div
            className={styles.features}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <div className={styles.feature}>
              <span className={styles.featureIcon}>🛒</span>
              <span>E-commerce</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>💼</span>
              <span>SaaS</span>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>🎨</span>
              <span>Portfolio</span>
            </div>
          </motion.div>

          <motion.div
            className={styles.cta}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.4 }}
          >
            <button 
              className={styles.ctaButton}
              onClick={() => {
                document.querySelector('#demo-explorer')?.scrollIntoView({ 
                  behavior: 'smooth' 
                });
              }}
            >
              Explorar Demo
              <span className={styles.arrow}>↓</span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default DemoHero;
