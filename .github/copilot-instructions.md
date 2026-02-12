# Demo de Diseños Web - Copilot Instructions

## Contexto del Proyecto

Este es una **demo interactiva de diseños web** para CBLuna. El objetivo es demostrar la capacidad de crear sitios web para diferentes industrias con múltiples estilos visuales, todo adaptado responsivamente.

**Concepto central**: Motor de Layout Dinámico que muestra cómo un mismo sistema modular puede generar diseños completamente distintos según la industria y estilo seleccionado.

### Estrategia de la Demo

**3 Industrias × 3 Estilos = 9 Combinaciones:**

**Industrias:**
1. **E-commerce** - Tienda online con productos, carrito, checkout
2. **SaaS** - Landing de producto digital con pricing y features
3. **Portfolio** - Portafolio personal/profesional con proyectos

**Estilos por industria:**
1. **Clásico** - Diseño tradicional, confiable, spacing cómodo
2. **Moderno** - Bold, gradientes, animaciones, vibrante
3. **Minimal** - Limpio, espacioso, monocromático, tipografía statement

**Objetivo**: Demostrar **amplitud** (diferentes industrias) y **profundidad** (sistema modular robusto), NO solo cantidad de ejemplos.

## Arquitectura del Proyecto

### Stack Principal
- **Framework**: Astro 5.x con integración de React 18
- **Estilos**: CSS Modules (`.module.css`) - NO Tailwind para componentes complejos
- **Internacionalización**: Sistema custom con nanostores (NO usar astro:i18n)
- **Animaciones**: Framer Motion + GSAP (scroll effects)
- **Estado**: Nanostores para estado global (industria, estilo, viewport)
- **Iconos**: Lucide React

### Estructura del Proyecto

```
src/
├── pages/
│   └── index.astro              # Página principal de la demo
├── layouts/
│   └── Layout.astro        # Layout alternativo
├── components/
│   ├── demo/
│   │   ├── Secciones/
│   │   │   ├── DemoHero.jsx           # Hero con título de la demo
│   │   │   ├── DemoExplorer.jsx       # Componente principal (motor)
│   │   │   └── DemoCTA.jsx            # Call to action final
│   │   ├── layouts/                    # Layouts por industria
│   │   │   ├── Ecommerce.jsx          # Layout E-commerce
│   │   │   ├── Saas.jsx               # Layout SaaS
│   │   │   └── Portfolio.jsx          # Layout Portfolio
│   │   └── css/
│   │       ├── demoHero.module.css
│   │       ├── demoExplorer.module.css
│   │       ├── ecommerce.module.css
│   │       ├── saas.module.css
│   │       └── portfolio.module.css
│   ├── react_components/
│   │   ├── NavBar.jsx               # Navbar adaptado para demo
│   │   └── navbar.module.css
│   └── global/
│       └── Footer.jsx
├── data/
│   ├── demoConfig.js            # Config objects (industrias + estilos)
│   ├── translations.js          # Diccionario es/en
│   └── variables.js             # Nanostores atoms
└── public/
    ├── fonts/
    ├── icons/
    └── image/
        └── demos/               # Screenshots/mockups de diseños
```

### Arquitectura del Motor Modular

**NO crear 9 sitios separados. Crear 1 motor + layers de configuración:**

```javascript
// src/data/demoConfig.js

export const industryConfig = {
  ecommerce: {
    id: 'ecommerce',
    name: 'E-commerce',
    heroType: 'product-showcase',
    sections: ['hero', 'featured', 'categories', 'testimonials', 'cta'],
    features: ['Carrito de compras', 'Filtros avanzados', 'Checkout seguro'],
    cta: 'Ver Productos',
    mockContent: {
      heroTitle: 'Descubre Productos Únicos',
      products: [...], // Array de productos demo
    }
  },
  saas: {
    id: 'saas',
    name: 'SaaS',
    heroType: 'value-proposition',
    sections: ['hero', 'features', 'pricing', 'faq', 'cta'],
    features: ['Dashboard completo', 'Integraciones', 'Analytics'],
    cta: 'Empezar Gratis',
    mockContent: {
      heroTitle: 'Potencia Tu Negocio',
      plans: [...], // Array de planes pricing
    }
  },
  portfolio: {
    id: 'portfolio',
    name: 'Portfolio',
    heroType: 'personal-brand',
    sections: ['hero', 'projects', 'about', 'contact'],
    features: ['Galería interactiva', 'Case studies', 'Formulario contacto'],
    cta: 'Ver Proyectos',
    mockContent: {
      heroTitle: 'Diseñador & Desarrollador',
      projects: [...], // Array de proyectos
    }
  }
};

export const styleConfig = {
  classic: {
    id: 'classic',
    name: 'Clásico',
    spacing: 'comfortable',     // padding/margin amplios
    typography: 'serif-headers', // Headers serif, body sans
    colors: 'muted-palette',     // Colores apagados, confiables
    animations: 'subtle',        // Fade-ins suaves
  },
  modern: {
    id: 'modern',
    name: 'Moderno',
    spacing: 'tight',
    typography: 'sans-bold',
    colors: 'vibrant-gradient',  // Gradientes, colores vibrantes
    animations: 'dynamic',       // Parallax, slide-ins
  },
  minimal: {
    id: 'minimal',
    name: 'Minimal',
    spacing: 'generous',         // Mucho whitespace
    typography: 'mono-accents',  // Sans con acentos mono
    colors: 'monochrome',        // B/N con 1 color accent
    animations: 'micro',         // Solo micro-interacciones
  }
};
```

**Componente motor (DemoExplorer.jsx):**

```jsx
import { industryConfig, styleConfig } from '../../../data/demoConfig';
import Ecommerce from '../layouts/Ecommerce';
import Saas from '../layouts/Saas';
import Portfolio from '../layouts/Portfolio';

const DemoExplorer = () => {
  const [selectedIndustry, setSelectedIndustry] = useState('ecommerce');
  const [selectedStyle, setSelectedStyle] = useState('modern');
  const [viewport, setViewport] = useState('desktop'); // desktop|tablet|mobile
  
  const renderLayout = () => {
    const config = {
      industry: industryConfig[selectedIndustry],
      style: styleConfig[selectedStyle],
      viewport
    };
    
    switch (selectedIndustry) {
      case 'ecommerce': return <Ecommerce config={config} />;
      case 'saas': return <Saas config={config} />;
      case 'portfolio': return <Portfolio config={config} />;
    }
  };
  
  return (
    <div className={styles.explorer}>
      {/* Controles: Industria, Estilo, Viewport */}
      <Controls 
        onIndustryChange={setSelectedIndustry}
        onStyleChange={setSelectedStyle}
        onViewportChange={setViewport}
      />
      
      {/* Preview responsivo */}
      <Preview viewport={viewport}>
        {renderLayout()}
      </Preview>
      
      {/* Mini-specs del diseño activo */}
      <Specs config={industryConfig[selectedIndustry]} />
    </div>
  );
};
```

## Patrones Específicos del Proyecto

### 1. Sistema de Configuración Modular

**Principio clave**: NO duplicar código. Usar config objects para generar variantes.

```jsx
// Layout recibe config y se adapta
const Ecommerce = ({ config }) => {
  const { industry, style, viewport } = config;
  
  // Aplicar estilos dinámicamente
  const containerClass = `
    ${styles.ecommerce}
    ${styles[style.id]}
    ${styles[viewport]}
  `;
  
  return (
    <div className={containerClass}>
      <Hero content={industry.mockContent} style={style} />
      <Products style={style} />
      {/* ... más secciones */}
    </div>
  );
};
```

### 2. CSS Modules con Variantes

**Estructura de estilos por layout:**

```css
/* ecommerce.module.css */

/* Base styles */
.ecommerce {
  /* Estilos compartidos */
}

/* Style variants */
.classic {
  --spacing: 2rem;
  --font-header: 'Georgia', serif;
  --color-primary: #2C3E50;
}

.modern {
  --spacing: 1rem;
  --font-header: 'Inter', sans-serif;
  --color-primary: #6366F1;
}

.minimal {
  --spacing: 3rem;
  --font-header: 'Roboto Mono', monospace;
  --color-primary: #000000;
}

/* Viewport variants */
.desktop { max-width: 1200px; }
.tablet { max-width: 768px; }
.mobile { max-width: 375px; }
```

### 3. Componente de Controles (DemoExplorer)

```jsx
const Controls = ({ onIndustryChange, onStyleChange, onViewportChange }) => {
  return (
    <div className={styles.controls}>
      {/* Selector de Industria */}
      <div className={styles.industrySelector}>
        <h3>Industria</h3>
        <div className={styles.tabs}>
          <button onClick={() => onIndustryChange('ecommerce')}>
            E-commerce
          </button>
          <button onClick={() => onIndustryChange('saas')}>
            SaaS
          </button>
          <button onClick={() => onIndustryChange('portfolio')}>
            Portfolio
          </button>
        </div>
      </div>

      {/* Selector de Estilo */}
      <div className={styles.styleSelector}>
        <h3>Estilo</h3>
        <div className={styles.radioGroup}>
          <label>
            <input type="radio" name="style" value="classic" 
              onChange={(e) => onStyleChange(e.target.value)} />
            Clásico
          </label>
          <label>
            <input type="radio" name="style" value="modern" 
              onChange={(e) => onStyleChange(e.target.value)} defaultChecked />
            Moderno
          </label>
          <label>
            <input type="radio" name="style" value="minimal" 
              onChange={(e) => onStyleChange(e.target.value)} />
            Minimal
          </label>
        </div>
      </div>

      {/* Selector de Viewport */}
      <div className={styles.viewportSelector}>
        <h3>Viewport</h3>
        <div className={styles.buttons}>
          <button onClick={() => onViewportChange('mobile')}>
            📱 Mobile
          </button>
          <button onClick={() => onViewportChange('tablet')}>
            📱 Tablet
          </button>
          <button onClick={() => onViewportChange('desktop')}>
            💻 Desktop
          </button>
        </div>
        
        {/* Drag slider (solo desktop) */}
        <input 
          type="range" 
          min="375" 
          max="1200" 
          className={styles.widthSlider}
        />
      </div>
    </div>
  );
};
```

### 4. Viewport Responsive

```jsx
const Preview = ({ viewport, children }) => {
  const [customWidth, setCustomWidth] = useState(1200);
  
  const widthMap = {
    mobile: 375,
    tablet: 768,
    desktop: 1200
  };
  
  const previewWidth = viewport === 'custom' ? customWidth : widthMap[viewport];
  
  return (
    <div className={styles.previewContainer}>
      <div 
        className={styles.preview}
        style={{ 
          width: `${previewWidth}px`,
          transition: 'width 0.3s ease'
        }}
      >
        {children}
      </div>
    </div>
  );
};
```

### 5. Integración Astro-React

**CRÍTICO**: Mantener directivas correctas

```astro
---
// src/pages/index.astro
import Layout from '../layouts/Layout.astro';
import DemoHero from '../components/demo/Secciones/DemoHero.jsx';
import DemoExplorer from '../components/demo/Secciones/DemoExplorer.jsx';
import DemoCTA from '../components/demo/Secciones/DemoCTA.jsx';
---

<Layout title="Demo Diseños Web | CBLuna" showNavBar={true} showFooter={false}>
  <DemoHero client:load />
  <DemoExplorer client:load transition:persist />
  <DemoCTA client:load />
</Layout>
```

- `client:load`: Componente se hidrata inmediatamente
- `transition:persist`: Mantiene estado entre navegaciones
- **NO usar** `client:only` a menos que haya nanostores

## Convenciones de Código

### Estructura de Componentes React
```jsx
// 1. Imports: React → third-party → local → config → estilos
import React, { useState, useEffect } from "react";
import { motion } from 'framer-motion';
import { industryConfig, styleConfig } from '../../../data/demoConfig';
import styles from './component.module.css';

// 2. Component con props destructuring
const Component = ({ config }) => {
  const [state, setState] = useState();
  
  useEffect(() => { ... }, []);
  
  return <div className={styles.container}>...</div>;
};

export default Component;
```

### Nomenclatura
- **Componentes React**: PascalCase (`DemoExplorer.jsx`, `Ecommerce.jsx`)
- **CSS Modules**: camelCase (`demoExplorer.module.css`, `ecommerce.module.css`)
- **Config files**: camelCase (`demoConfig.js`)
- **Props**: camelCase (`selectedIndustry`, `onStyleChange`)

### Comandos de Desarrollo

```bash
npm run dev      # Dev server localhost:4321
npm run build    # astro check && astro build
npm run preview  # Preview build localmente
```

## Gestión de Assets y Base URL

**CRÍTICO**: Este proyecto usa una base URL configurada en `astro.config.mjs`:

```javascript
export default defineConfig({
  base: './cbl_diseno_web_demo',
  // ...
});
```

### Reglas obligatorias para rutas de assets:

#### 1. Archivos `.astro` y componentes React (`.jsx`):
**SIEMPRE usar `import.meta.env.BASE_URL` para assets en `public/`**

```jsx
// ✅ CORRECTO
<img src={`${import.meta.env.BASE_URL}/image/logos/logo.png`} alt="Logo" />
<link rel="icon" href={`${import.meta.env.BASE_URL}/favicon.png`} />

// ❌ INCORRECTO - se romperá en producción
<img src="/image/logos/logo.png" alt="Logo" />
<link rel="icon" href="/favicon.png" />
```

#### 2. Archivos CSS Modules (`.module.css`):
**NO usar BASE_URL** - CSS se procesa diferente por Astro

```css
/* ✅ CORRECTO en .module.css */
.icon {
  background-image: url('/image/icon.png');
}
```

#### 3. Fonts en archivos CSS globales:
Para fonts referenciadas desde CSS, agregar manualmente la base:

```css
/* CORRECTO */
@font-face {
  font-family: 'Inter';
  src: url('./cbl_diseno_web_demo/fonts/Inter.ttf') format('truetype');
}
```

### Patrón común: imágenes dinámicas en React
```jsx
const MyComponent = () => {
  return (
    <div>
      <img 
        src={`${import.meta.env.BASE_URL}/image/isotipodemo/nethive.png`} 
        alt="NetHive" 
        className={styles.logo} 
      />
    </div>
  );
};
```

## Errores Críticos a Evitar

### Críticos (Rompen funcionalidad)
- ❌ **NO duplicar** layouts completos - usar config objects
- ❌ **NO hardcodear** estilos en componentes - usar CSS variables
- ❌ **NO crear** 9 archivos separados - usar 1 motor + config
- ❌ **NO omitir** `client:load` en componentes interactivos
- ❌ **NO usar** Tailwind para layouts complejos - CSS Modules obligatorio

### Mejores Prácticas
- ✅ **Usar** config objects para variantes (industria, estilo)
- ✅ **Centralizar** contenido mock en `demoConfig.js`
- ✅ **Aplicar** CSS variables para theming dinámico
- ✅ **Mantener** componentes pequeños y reutilizables
- ✅ **Probar** en mobile primero (viewport 375px)

## Estructura de Página Index

**Simplicidad absoluta:**

```astro
---
import Layout from '../layouts/Layout.astro';
import DemoHero from '../components/demo/Secciones/DemoHero.jsx';
import DemoExplorer from '../components/demo/Secciones/DemoExplorer.jsx';
import DemoCTA from '../components/demo/Secciones/DemoCTA.jsx';
---

<Layout title="Demo Diseños Web | CBLuna" showFooter={false}>
  <!-- Hero breve -->
  <DemoHero client:load />
  
  <!-- Motor principal (controles + preview) -->
  <DemoExplorer client:load transition:persist />
  
  <!-- CTA final -->
  <DemoCTA client:load />
</Layout>
```

**Total: 3 componentes. NO más secciones.**

## Referencias Rápidas

### Añadir nueva industria:
1. Agregar config en `demoConfig.js` → `industryConfig`
2. Crear layout en `components/demo/layouts/NombreIndustria.jsx`
3. Agregar case en `DemoExplorer.jsx` → `renderLayout()`
4. Crear CSS module `components/demo/css/nombreIndustria.module.css`

### Añadir nuevo estilo:
1. Agregar config en `demoConfig.js` → `styleConfig`
2. Agregar clase CSS en cada layout module (`.nuevoEstilo`)
3. Definir variables CSS específicas del estilo
4. Actualizar selector de estilos en `Controls`

### Modificar viewport:
1. Ajustar `widthMap` en componente `Preview`
2. Actualizar breakpoints en CSS modules
3. Probar en DevTools con viewport simulado

### Debugging común:
- **Layout no cambia**: Verificar `selectedIndustry` en state
- **Estilos no aplican**: Revisar className dinámico en layout
- **Preview no redimensiona**: Comprobar `previewWidth` en inline styles
- **Componente no reactivo**: Agregar `client:load` en `.astro`

## Notas de Implementación

1. **Performance**: Lazy load layouts con React.lazy() si 9 combinaciones pesan mucho
2. **Mobile**: Drag slider NO funciona bien en touch - solo botones en mobile
3. **Animaciones**: Usar Framer Motion para transiciones entre layouts
4. **Assets**: Screenshots en `public/image/demos/` con naming `industry-style.jpg`
5. **Testing**: Probar TODAS las 9 combinaciones en 3 viewports = 27 tests

## Mensaje de la Demo

**NO**: "Mira cuántas combinaciones tengo"  
**SÍ**: "Sea cual sea tu industria y preferencia de estilo, podemos adaptarnos perfectamente"

La demo debe sentirse como un **motor configurable**, NO como una galería estática.

---

**Tiempo estimado de implementación**: 4 horas para demo completa con 9 variantes pulidas.
