import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Star, Heart, Search, Filter } from 'lucide-react';
import styles from '../css/ecommerce.module.css';

const Ecommerce = ({ config }) => {
  const { industry, style, viewport } = config;
  const content = industry.mockContent;

  // Mapeo de categorías a URLs de imágenes específicas
  const categoryImages = {
    'Audio': 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop&q=80',
    'Wearables': 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop&q=80',
    'Fotografía': 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop&q=80',
    'Computación': 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop&q=80',
    'Tablet': 'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=400&fit=crop&q=80',
    'Monitor': 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&h=400&fit=crop&q=80',
    'Accesorios': 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop&q=80',
    'Gaming': 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=400&fit=crop&q=80'
  };

  // Clases dinámicas basadas en estilo y viewport
  const containerClass = `
    ${styles.ecommerce}
    ${styles[style.id]}
    ${styles[viewport.id]}
  `.trim();

  return (
    <div className={containerClass}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <motion.h1 
            className={styles.heroTitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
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
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <button className={styles.heroCTA}>
              {content.heroCTA}
            </button>
            <div className={styles.searchBar}>
              <Search size={20} />
              <input type="text" placeholder="Buscar productos..." />
            </div>
          </motion.div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.heroImage}>
            <img 
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop&q=80" 
              alt="Producto destacado - Auriculares Premium"
              style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit' }}
            />
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className={styles.categories}>
        <h2 className={styles.sectionTitle}>Categorías Populares</h2>
        <div className={styles.categoryGrid}>
          {content.categories.map((cat, idx) => (
            <motion.div
              key={idx}
              className={styles.categoryCard}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <span className={styles.categoryIcon}>{cat.icon}</span>
              <h3>{cat.name}</h3>
              <span className={styles.categoryCount}>{cat.count} productos</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className={styles.featured}>
        <div className={styles.featuredHeader}>
          <h2 className={styles.sectionTitle}>{content.featured.title}</h2>
          <button className={styles.filterBtn}>
            <Filter size={18} />
            Filtros
          </button>
        </div>
        <div className={styles.productsGrid}>
          {content.featured.products.map((product) => (
            <motion.div
              key={product.id}
              className={styles.productCard}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: product.id * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className={styles.productImage}>
                <div className={styles.imagePlaceholder}>
                  <img 
                    src={categoryImages[product.category] || `https://source.unsplash.com/400x400/?${product.category.toLowerCase()},product`}
                    alt={product.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    loading="lazy"
                  />
                </div>
                <button className={styles.wishlistBtn}>
                  <Heart size={20} />
                </button>
                <span className={styles.productBadge}>Nuevo</span>
              </div>
              <div className={styles.productInfo}>
                <span className={styles.productCategory}>{product.category}</span>
                <h3 className={styles.productName}>{product.name}</h3>
                <div className={styles.productRating}>
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                    />
                  ))}
                  <span>({product.rating})</span>
                </div>
                <div className={styles.productFooter}>
                  <span className={styles.productPrice}>
                    ${product.price.toFixed(2)}
                  </span>
                  <button className={styles.addToCartBtn}>
                    <ShoppingCart size={18} />
                    Agregar
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className={styles.testimonials}>
        <h2 className={styles.sectionTitle}>Lo Que Dicen Nuestros Clientes</h2>
        <div className={styles.testimonialsGrid}>
          {content.testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              className={styles.testimonialCard}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
            >
              <div className={styles.testimonialRating}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className={styles.testimonialText}>{testimonial.text}</p>
              <div className={styles.testimonialAuthor}>
                <div className={styles.authorAvatar}>
                  {testimonial.name.charAt(0)}
                </div>
                <span>{testimonial.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <h2>Únete a Miles de Clientes Satisfechos</h2>
          <p>Descubre productos únicos con envío gratis en pedidos mayores a $50</p>
          <button className={styles.ctaButton}>
            {industry.cta}
          </button>
        </div>
      </section>

      {/* Footer Simplificado */}
      <section className={styles.footer}>
        <div className={styles.footerContent}>
          <p>Productos • Categorías • Ofertas • Envíos • Devoluciones • FAQ • Email • Chat • Teléfono</p>
        </div>
        <div className={styles.footerBottom}>
          <p>© 2024 E-commerce Demo. Todos los derechos reservados.</p>
        </div>
      </section>
    </div>
  );
};

export default Ecommerce;
