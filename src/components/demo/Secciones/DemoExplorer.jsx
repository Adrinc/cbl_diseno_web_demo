import React, { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, Tablet, Smartphone } from 'lucide-react';
import { getAllIndustries, getAllStyles, getAllViewports } from '../../../data/demoConfig';
import styles from '../css/demoExplorer.module.css';

// Lazy load layouts para mejor performance
const Ecommerce = lazy(() => import('../layouts/Ecommerce'));
const Saas = lazy(() => import('../layouts/Saas'));
const Portfolio = lazy(() => import('../layouts/Portfolio'));

// Loading component
const LayoutLoader = () => (
  <div className={styles.layoutLoader}>
    <div className={styles.loaderSpinner}></div>
    <p>Cargando diseño...</p>
  </div>
);

const DemoExplorer = () => {
  const industries = getAllIndustries();
  const styles_config = getAllStyles();
  const viewports = getAllViewports();

  const [selectedIndustry, setSelectedIndustry] = useState(industries[0]);
  const [selectedStyle, setSelectedStyle] = useState(styles_config[1]); // Modern por defecto
  const [selectedViewport, setSelectedViewport] = useState(viewports[2]); // Desktop por defecto
  const [customWidth, setCustomWidth] = useState(1200);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [isMobileScreen, setIsMobileScreen] = useState(false);

  // Detectar touch devices y pantallas móviles
  useEffect(() => {
    const checkTouch = () => {
      setIsTouchDevice(
        'ontouchstart' in window || 
        navigator.maxTouchPoints > 0 || 
        navigator.msMaxTouchPoints > 0
      );
    };
    
    const checkScreenSize = () => {
      setIsMobileScreen(window.innerWidth < 768);
    };
    
    checkTouch();
    checkScreenSize();
    
    window.addEventListener('resize', checkTouch);
    window.addEventListener('resize', checkScreenSize);
    
    return () => {
      window.removeEventListener('resize', checkTouch);
      window.removeEventListener('resize', checkScreenSize);
    };
  }, []);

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
        return <Saas config={config} />;
      case 'portfolio':
        return <Portfolio config={config} />;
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
    <div className={styles.demoLayout}>
      {/* Sidebar Sticky con todos los controles */}
      <aside className={styles.sidebar}>
        {/* Header del Sidebar */}
        <div className={styles.sidebarHeader}>
          <div className={styles.logoSection}>
            <h1 className={styles.logoTitle}>Demo Studio</h1>
            <p className={styles.logoSubtitle}>Motor de Diseños Web</p>
          </div>
          <a href="https://cbluna.com/" className={styles.exitButton} aria-label="Salir de la demo">
            Salir Demo
          </a>
        </div>

        {/* Controles */}
        <div className={styles.sidebarControls}>
          
          {/* Selector de Industria */}
          <div className={styles.controlGroup} role="group" aria-labelledby="industry-label">
            <h3 id="industry-label" className={styles.controlTitle}>Industria</h3>
            <div className={styles.industryTabs} role="tablist">
              {industries.map((industry) => (
                <button
                  key={industry.id}
                  role="tab"
                  aria-selected={selectedIndustry.id === industry.id}
                  aria-label={`Seleccionar industria ${industry.name}`}
                  className={`${styles.tab} ${selectedIndustry.id === industry.id ? styles.active : ''}`}
                  onClick={() => handleIndustryChange(industry)}
                  tabIndex={selectedIndustry.id === industry.id ? 0 : -1}
                >
                  <span className={styles.tabIcon} aria-hidden="true">{industry.icon}</span>
                  <span className={styles.tabLabel}>{industry.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Selector de Estilo */}
          <div className={styles.controlGroup} role="radiogroup" aria-labelledby="style-label">
            <h3 id="style-label" className={styles.controlTitle}>Estilo Visual</h3>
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
                    aria-label={`Estilo ${style.name}: ${style.description}`}
                  />
                  <span className={styles.radioCustom}>
                    <span className={styles.radioIcon} aria-hidden="true">{style.icon}</span>
                    <span className={styles.radioText}>
                      <strong>{style.name}</strong>
                      <small>{style.description}</small>
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Selector de Viewport - Oculto en pantallas móviles reales */}
          {!isMobileScreen && (
          <div className={styles.controlGroup} role="group" aria-labelledby="viewport-label">
            <h3 id="viewport-label" className={styles.controlTitle}>Tamaño de Pantalla</h3>
            <div className={styles.viewportButtons} role="toolbar">
              {viewports.map((viewport) => (
                <button
                  key={viewport.id}
                  className={`${styles.viewportBtn} ${selectedViewport.id === viewport.id ? styles.active : ''}`}
                  onClick={() => handleViewportChange(viewport)}
                  aria-pressed={selectedViewport.id === viewport.id}
                  aria-label={`Cambiar a vista ${viewport.name} (${viewport.width} píxeles)`}
                  title={viewport.name}
                >
                  {getViewportIcon(viewport.id)}
                  <span>{viewport.name}</span>
                  <span className={styles.viewportWidth}>{viewport.width}px</span>
                </button>
              ))}
            </div>

            {/* Slider de ancho personalizado (solo desktop sin touch) */}
            {selectedViewport.id === 'desktop' && !isTouchDevice && (
              <div className={styles.widthSlider}>
                <label htmlFor="width-slider">
                  Ancho: <strong>{customWidth}px</strong>
                </label>
                <input
                  id="width-slider"
                  type="range"
                  min="375"
                  max="1920"
                  value={customWidth}
                  onChange={(e) => setCustomWidth(Number(e.target.value))}
                  className={styles.slider}
                  aria-label={`Ajustar ancho personalizado. Valor actual: ${customWidth} píxeles`}
                  aria-valuemin={375}
                  aria-valuemax={1920}
                  aria-valuenow={customWidth}
                />
              </div>
            )}
          </div>
          )}

          {/* Info del diseño activo */}
          <div className={styles.specsSection} role="complementary" aria-label="Especificaciones del diseño seleccionado">
            <div className={styles.specCard}>
              <h4 id="features-heading">Características</h4>
              <ul aria-labelledby="features-heading">
                {selectedIndustry.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </aside>

      {/* Área de Preview */}
      <main className={styles.previewArea}>
        <div className={styles.previewHeader}>
          <div className={styles.browserBar} aria-label="Barra de navegador simulada">
            <div className={styles.browserDots} aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div className={styles.browserUrl} role="textbox" aria-readonly="true">
              https://ejemplo-{selectedIndustry.id}.com
            </div>
          </div>
        </div>

        <div 
          className={styles.previewWrapper} 
          role="main"
          aria-label={`Vista previa de diseño ${selectedIndustry.name} en estilo ${selectedStyle.name} para ${selectedViewport.name}`}
          aria-live="polite"
        >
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
              <Suspense fallback={<LayoutLoader />}>
                {renderLayout()}
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default DemoExplorer;
