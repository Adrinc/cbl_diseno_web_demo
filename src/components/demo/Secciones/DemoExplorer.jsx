import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, Tablet, Smartphone } from 'lucide-react';
import { getAllIndustries, getAllStyles, getAllViewports } from '../../../data/demoConfig';
import Ecommerce from '../layouts/Ecommerce';
import styles from '../css/demoExplorer.module.css';

// Placeholder temporal para SaaS y Portfolio
const LayoutPlaceholder = ({ industry, style, viewport }) => {
  return (
    <div className={styles.placeholder}>
      <h2>Layout {industry.name}</h2>
      <p>Estilo: {style.name}</p>
      <p>Viewport: {viewport.name}</p>
      <div className={styles.mockContent}>
        <div className={styles.mockHeader}></div>
        <div className={styles.mockBody}>
          <div className={styles.mockBox}></div>
          <div className={styles.mockBox}></div>
          <div className={styles.mockBox}></div>
        </div>
      </div>
      <p style={{ marginTop: '2rem', color: '#666', fontSize: '0.875rem' }}>
        Próximamente...
      </p>
    </div>
  );
};

const DemoExplorer = () => {
  const industries = getAllIndustries();
  const styles_config = getAllStyles();
  const viewports = getAllViewports();

  const [selectedIndustry, setSelectedIndustry] = useState(industries[0]);
  const [selectedStyle, setSelectedStyle] = useState(styles_config[1]); // Modern por defecto
  const [selectedViewport, setSelectedViewport] = useState(viewports[2]); // Desktop por defecto
  const [customWidth, setCustomWidth] = useState(1200);

  const handleIndustryChange = (industry) => {
    setSelectedIndustry(industry);
  };

  const handleStyleChange = (style) => {
    setSelectedStyle(style);
  };

  const handleViewportChange = (viewport) => {
    setSelectedViewport(viewport);
    setCustomWidth(viewport.width);
  };

  // Renderizar el layout según la industria
  const renderLayout = () => {
    const config = {
      industry: selectedIndustry,
      style: selectedStyle,
      viewport: selectedViewport
    };

    switch (selectedIndustry.id) {
      case 'ecommerce':
        return <Ecommerce config={config} />;
      case 'saas':
      case 'portfolio':
        return (
          <LayoutPlaceholder
            industry={selectedIndustry}
            style={selectedStyle}
            viewport={selectedViewport}
          />
        );
      default:
        return null;
    }
  };

  const getViewportIcon = (viewportId) => {
    switch (viewportId) {
      case 'mobile':
        return <Smartphone size={20} />;
      case 'tablet':
        return <Tablet size={20} />;
      case 'desktop':
        return <Monitor size={20} />;
      default:
        return <Monitor size={20} />;
    }
  };

  return (
    <section id="demo-explorer" className={styles.explorer}>
      <div className={styles.container}>
        
        {/* Controles superiores */}
        <div className={styles.controls}>
          
          {/* Selector de Industria */}
          <div className={styles.controlGroup}>
            <h3 className={styles.controlTitle}>Industria</h3>
            <div className={styles.industryTabs}>
              {industries.map((industry) => (
                <button
                  key={industry.id}
                  className={`${styles.tab} ${selectedIndustry.id === industry.id ? styles.active : ''}`}
                  onClick={() => handleIndustryChange(industry)}
                >
                  <span className={styles.tabIcon}>{industry.icon}</span>
                  <span className={styles.tabLabel}>{industry.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Selector de Estilo */}
          <div className={styles.controlGroup}>
            <h3 className={styles.controlTitle}>Estilo Visual</h3>
            <div className={styles.styleRadios}>
              {styles_config.map((style) => (
                <label
                  key={style.id}
                  className={`${styles.radioLabel} ${selectedStyle.id === style.id ? styles.active : ''}`}
                >
                  <input
                    type="radio"
                    name="style"
                    value={style.id}
                    checked={selectedStyle.id === style.id}
                    onChange={() => handleStyleChange(style)}
                    className={styles.radioInput}
                  />
                  <span className={styles.radioCustom}>
                    <span className={styles.radioIcon}>{style.icon}</span>
                    <span className={styles.radioText}>
                      <strong>{style.name}</strong>
                      <small>{style.description}</small>
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Selector de Viewport */}
          <div className={styles.controlGroup}>
            <h3 className={styles.controlTitle}>Tamaño de Pantalla</h3>
            <div className={styles.viewportButtons}>
              {viewports.map((viewport) => (
                <button
                  key={viewport.id}
                  className={`${styles.viewportBtn} ${selectedViewport.id === viewport.id ? styles.active : ''}`}
                  onClick={() => handleViewportChange(viewport)}
                  title={viewport.name}
                >
                  {getViewportIcon(viewport.id)}
                  <span>{viewport.name}</span>
                  <span className={styles.viewportWidth}>{viewport.width}px</span>
                </button>
              ))}
            </div>

            {/* Slider de ancho personalizado (solo desktop) */}
            {selectedViewport.id === 'desktop' && (
              <div className={styles.widthSlider}>
                <label>
                  Ancho personalizado: <strong>{customWidth}px</strong>
                </label>
                <input
                  type="range"
                  min="375"
                  max="1920"
                  value={customWidth}
                  onChange={(e) => setCustomWidth(Number(e.target.value))}
                  className={styles.slider}
                />
              </div>
            )}
          </div>
        </div>

        {/* Preview del layout */}
        <div className={styles.previewContainer}>
          <div className={styles.previewHeader}>
            <div className={styles.browserBar}>
              <div className={styles.browserDots}>
                <span></span>
                <span></span>
                <span></span>
              </div>
              <div className={styles.browserUrl}>
                https://ejemplo-{selectedIndustry.id}.com
              </div>
            </div>
          </div>

          <div className={styles.previewWrapper}>
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedIndustry.id}-${selectedStyle.id}-${selectedViewport.id}`}
                className={styles.preview}
                style={{
                  width: selectedViewport.id === 'desktop' ? `${customWidth}px` : `${selectedViewport.width}px`,
                }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                {renderLayout()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Info del diseño activo */}
        <div className={styles.specs}>
          <div className={styles.specCard}>
            <h4>Características</h4>
            <ul>
              {selectedIndustry.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
          </div>
          
          <div className={styles.specCard}>
            <h4>Especificaciones de Estilo</h4>
            <dl>
              <dt>Tipografía:</dt>
              <dd>{selectedStyle.characteristics.fontFamily.heading}</dd>
              <dt>Espaciado:</dt>
              <dd>{selectedStyle.characteristics.spacing.section}</dd>
              <dt>Bordes:</dt>
              <dd>{selectedStyle.characteristics.borderRadius}</dd>
            </dl>
          </div>
        </div>

      </div>
    </section>
  );
};

export default DemoExplorer;
