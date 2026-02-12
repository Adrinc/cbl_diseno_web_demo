import React from 'react';
import { motion } from 'framer-motion';
import { Check, X, Zap, Shield, Users, TrendingUp, BarChart3, Clock } from 'lucide-react';
import styles from '../css/saas.module.css';

const Saas = ({ config }) => {
  const { industry, style, viewport } = config;
  const content = industry.mockContent;

  const containerClass = `
    ${styles.saas}
    ${styles[style.id]}
    ${styles[viewport.id]}
  `.trim();

  return (
    <div className={containerClass}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <motion.div
            className={styles.badge}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Zap size={16} />
            <span>Nuevo: Integración con IA</span>
          </motion.div>
          
          <motion.h1 
            className={styles.heroTitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {content.heroTitle}
          </motion.h1>
          
          <motion.p 
            className={styles.heroSubtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {content.heroSubtitle}
          </motion.p>
          
          <motion.div 
            className={styles.heroActions}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <button className={styles.heroCTA}>
              {content.heroCTA}
            </button>
            <button className={styles.heroSecondary}>
              {content.heroSecondary}
            </button>
          </motion.div>

          <motion.div 
            className={styles.heroStats}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className={styles.stat}>
              <strong>10k+</strong>
              <span>Empresas</span>
            </div>
            <div className={styles.stat}>
              <strong>99.9%</strong>
              <span>Uptime</span>
            </div>
            <div className={styles.stat}>
              <strong>24/7</strong>
              <span>Soporte</span>
            </div>
          </motion.div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.dashboardMock}>
            <div className={styles.mockWindow}>
              <div className={styles.mockHeader}>
                <div className={styles.mockDots}>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
              <div className={styles.mockContent}>
                <div className={styles.mockChart}></div>
                <div className={styles.mockMetrics}>
                  <div className={styles.mockMetric}></div>
                  <div className={styles.mockMetric}></div>
                  <div className={styles.mockMetric}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className={styles.featuresHeader}>
          <h2 className={styles.sectionTitle}>{content.features.title}</h2>
          <p className={styles.sectionSubtitle}>
            Todas las herramientas que necesitas en una sola plataforma
          </p>
        </div>
        
        <div className={styles.featuresGrid}>
          {content.features.items.map((feature, idx) => (
            <motion.div
              key={idx}
              className={styles.featureCard}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className={styles.featureIcon}>{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Integrations Section */}
      <section className={styles.integrations}>
        <h3 className={styles.integrationsTitle}>
          Se integra con tus herramientas favoritas
        </h3>
        <div className={styles.integrationsGrid}>
          {content.integrations.map((integration, idx) => (
            <motion.div
              key={idx}
              className={styles.integrationCard}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ scale: 1.1 }}
            >
              <span className={styles.integrationIcon}>{integration.icon}</span>
              <span className={styles.integrationName}>{integration.name}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className={styles.pricing}>
        <div className={styles.pricingHeader}>
          <h2 className={styles.sectionTitle}>{content.pricing.title}</h2>
          <p className={styles.sectionSubtitle}>
            Elige el plan perfecto para tu equipo
          </p>
        </div>
        
        <div className={styles.pricingGrid}>
          {content.pricing.plans.map((plan, idx) => (
            <motion.div
              key={idx}
              className={`${styles.pricingCard} ${plan.popular ? styles.popular : ''}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
            >
              {plan.popular && (
                <div className={styles.popularBadge}>Más Popular</div>
              )}
              
              <div className={styles.planHeader}>
                <h3>{plan.name}</h3>
                <p>{plan.description}</p>
              </div>
              
              <div className={styles.planPrice}>
                {typeof plan.price === 'number' ? (
                  <>
                    <span className={styles.priceSymbol}>$</span>
                    <span className={styles.priceAmount}>{plan.price}</span>
                    <span className={styles.pricePeriod}>{plan.period}</span>
                  </>
                ) : (
                  <span className={styles.priceCustom}>{plan.price}</span>
                )}
              </div>
              
              <ul className={styles.planFeatures}>
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx}>
                    <Check size={18} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className={styles.planCTA}>
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className={styles.faq}>
        <h2 className={styles.sectionTitle}>Preguntas Frecuentes</h2>
        <div className={styles.faqGrid}>
          {content.faq.map((item, idx) => (
            <motion.div
              key={idx}
              className={styles.faqItem}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <h4>{item.question}</h4>
              <p>{item.answer}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <h2>Comienza Tu Prueba Gratuita Hoy</h2>
          <p>Sin tarjeta de crédito. Cancela cuando quieras.</p>
          <div className={styles.ctaActions}>
            <button className={styles.ctaButton}>
              {industry.cta}
            </button>
            <span className={styles.ctaNote}>14 días gratis • Sin compromiso</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <h4>Producto</h4>
            <ul>
              <li>Características</li>
              <li>Precio</li>
              <li>Integraciones</li>
              <li>Changelog</li>
            </ul>
          </div>
          <div className={styles.footerSection}>
            <h4>Empresa</h4>
            <ul>
              <li>Sobre nosotros</li>
              <li>Careers</li>
              <li>Blog</li>
              <li>Prensa</li>
            </ul>
          </div>
          <div className={styles.footerSection}>
            <h4>Recursos</h4>
            <ul>
              <li>Documentación</li>
              <li>API</li>
              <li>Guías</li>
              <li>Estatus</li>
            </ul>
          </div>
          <div className={styles.footerSection}>
            <h4>Legal</h4>
            <ul>
              <li>Privacidad</li>
              <li>Términos</li>
              <li>Seguridad</li>
            </ul>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>© 2024 SaaS Demo. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default Saas;
