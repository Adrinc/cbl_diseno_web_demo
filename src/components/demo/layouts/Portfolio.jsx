import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Twitter, Mail, ExternalLink, Code, Palette, Layout } from 'lucide-react';
import styles from '../css/portfolio.module.css';

const Portfolio = ({ config }) => {
  const { industry, style, viewport } = config;
  const content = industry.mockContent;

  // Mapeo de categorías de proyectos a URLs de imágenes específicas
  const projectImages = {
    'Desarrollo Web': 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&h=600&fit=crop',
    'UI/UX Design': 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
    'Branding': 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&h=600&fit=crop',
    'App Design': 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop'
  };

  const containerClass = `
    ${styles.portfolio}
    ${styles[style.id]}
    ${styles[viewport.id]}
  `.trim();

  return (
    <div className={containerClass}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <motion.div
          className={styles.heroContent}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className={styles.avatar}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.avatarInner}>AD</div>
          </motion.div>

          <motion.h1 
            className={styles.heroTitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {content.heroTitle}
          </motion.h1>
          
          <motion.p 
            className={styles.heroSubtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {content.heroSubtitle}
          </motion.p>
          
          <motion.div 
            className={styles.heroActions}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <button className={styles.heroCTA}>
              {content.heroCTA}
              <ArrowRight size={20} />
            </button>
            <button className={styles.heroSecondary}>
              {content.heroSecondary}
            </button>
          </motion.div>

          <motion.div 
            className={styles.socialLinks}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {content.contact.social.map((social, idx) => (
              <a key={idx} href={social.url} className={styles.socialLink}>
                {social.name === 'GitHub' && <Github size={20} />}
                {social.name === 'LinkedIn' && <Linkedin size={20} />}
                {social.name === 'Twitter' && <Twitter size={20} />}
                {social.name === 'Dribbble' && <Palette size={20} />}
              </a>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* About Section */}
      <section className={styles.about}>
        <div className={styles.aboutContent}>
          <motion.h2 
            className={styles.sectionTitle}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {content.about.title}
          </motion.h2>
          
          <motion.p 
            className={styles.aboutText}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {content.about.description}
          </motion.p>

          <motion.div 
            className={styles.statsGrid}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {content.about.stats.map((stat, idx) => (
              <div key={idx} className={styles.statCard}>
                <span className={styles.statNumber}>{stat.number}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section className={styles.projects}>
        <div className={styles.projectsHeader}>
          <motion.h2 
            className={styles.sectionTitle}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Proyectos Destacados
          </motion.h2>
          <motion.p 
            className={styles.sectionSubtitle}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Una selección de trabajos que definen mi estilo
          </motion.p>
        </div>

        <div className={styles.projectsGrid}>
          {content.projects.map((project, idx) => (
            <motion.div
              key={project.id}
              className={styles.projectCard}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className={styles.projectImage}>
                <div className={styles.imagePlaceholder}>
                  <img 
                    src={projectImages[project.category] || `https://source.unsplash.com/800x600/?${project.category.toLowerCase().replace(/ /g, '-')},design`}
                    alt={project.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    loading="lazy"
                  />
                </div>
                <div className={styles.projectOverlay}>
                  <button className={styles.projectViewBtn}>
                    Ver Proyecto
                    <ExternalLink size={18} />
                  </button>
                </div>
              </div>
              
              <div className={styles.projectInfo}>
                <div className={styles.projectMeta}>
                  <span className={styles.projectCategory}>{project.category}</span>
                  <span className={styles.projectYear}>{project.year}</span>
                </div>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>{project.description}</p>
                <div className={styles.projectTags}>
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className={styles.tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section className={styles.skills}>
        <motion.h2 
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {content.skills.title}
        </motion.h2>

        <div className={styles.skillsGrid}>
          {content.skills.categories.map((category, idx) => (
            <motion.div
              key={idx}
              className={styles.skillCategory}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className={styles.categoryIcon}>
                {category.name === 'Frontend' && <Code size={24} />}
                {category.name === 'Backend' && <Layout size={24} />}
                {category.name === 'Design' && <Palette size={24} />}
                {category.name === 'Tools' && <Github size={24} />}
              </div>
              <h3 className={styles.categoryTitle}>{category.name}</h3>
              <ul className={styles.skillsList}>
                {category.items.map((skill, sIdx) => (
                  <li key={sIdx}>{skill}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className={styles.contact}>
        <div className={styles.contactContent}>
          <motion.h2 
            className={styles.sectionTitle}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            ¿Tienes un proyecto en mente?
          </motion.h2>
          
          <motion.p 
            className={styles.contactSubtitle}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Estoy siempre abierto a nuevas oportunidades y colaboraciones
          </motion.p>

          <motion.div 
            className={styles.contactMethods}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <a href={`mailto:${content.contact.email}`} className={styles.contactMethod}>
              <Mail size={24} />
              <div>
                <strong>Email</strong>
                <span>{content.contact.email}</span>
              </div>
            </a>
            <a href={`tel:${content.contact.phone}`} className={styles.contactMethod}>
              <Mail size={24} />
              <div>
                <strong>Teléfono</strong>
                <span>{content.contact.phone}</span>
              </div>
            </a>
          </motion.div>

          <motion.button 
            className={styles.contactCTA}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
          >
            {industry.cta}
          </motion.button>
        </div>
      </section>

      {/* Footer */}
      <section className={styles.footer}>
        <div className={styles.footerContent}>
          <p>© 2024 Portfolio Demo. Hecho con ❤️ y código limpio.</p>
          <div className={styles.footerSocial}>
            {content.contact.social.map((social, idx) => (
              <a key={idx} href={social.url}>
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
