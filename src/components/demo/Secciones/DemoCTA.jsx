import React from 'react';
import { motion } from 'framer-motion';
import styles from '../css/demoCTA.module.css';

const DemoCTA = () => {
  return (
    <section className={styles.cta}>
      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={styles.title}>
            ¿Listo para tu Proyecto?
          </h2>
          
          <p className={styles.description}>
            Hemos demostrado nuestra capacidad de crear diseños adaptables y profesionales 
            para cualquier industria. Ahora es tu turno de tener un sitio web que destaque.
          </p>

          <div className={styles.features}>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>🚀</span>
              <div className={styles.featureText}>
                <strong>Entrega Rápida</strong>
                <span>2-4 semanas</span>
              </div>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>💎</span>
              <div className={styles.featureText}>
                <strong>Calidad Premium</strong>
                <span>Código limpio y optimizado</span>
              </div>
            </div>
            <div className={styles.feature}>
              <span className={styles.featureIcon}>📱</span>
              <div className={styles.featureText}>
                <strong>100% Responsive</strong>
                <span>Perfecto en todos los dispositivos</span>
              </div>
            </div>
          </div>

          <div className={styles.buttons}>
            <a href="/contacto" className={styles.primaryBtn}>
              Solicitar Cotización
              <span className={styles.arrow}>→</span>
            </a>
            <a href="/" className={styles.secondaryBtn}>
              Ver Más Ejemplos
            </a>
          </div>

          <p className={styles.note}>
            O programa una llamada de 30 minutos para discutir tu proyecto
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default DemoCTA;
