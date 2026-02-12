// ============================================
// CONFIG OBJECTS - MOTOR DE LAYOUT DINÁMICO
// ============================================

export const industryConfig = {
  ecommerce: {
    id: 'ecommerce',
    name: 'E-commerce',
    icon: '🛒',
    heroType: 'product-showcase',
    sections: ['hero', 'featured', 'categories', 'testimonials', 'cta'],
    features: [
      'Carrito de compras optimizado',
      'Filtros avanzados de productos',
      'Checkout seguro y rápido',
      'Sistema de reseñas',
      'Pasarela de pagos integrada'
    ],
    cta: 'Ver Productos',
    mockContent: {
      heroTitle: 'Descubre Productos Únicos',
      heroSubtitle: 'Calidad excepcional, entrega garantizada',
      heroCTA: 'Explorar Catálogo',
      
      featured: {
        title: 'Productos Destacados',
        products: [
          {
            id: 1,
            name: 'Auriculares Premium',
            price: 299.99,
            category: 'Audio',
            image: '/image/demos/ecom-product-1.jpg',
            rating: 4.8
          },
          {
            id: 2,
            name: 'Smartwatch Elite',
            price: 449.99,
            category: 'Wearables',
            image: '/image/demos/ecom-product-2.jpg',
            rating: 4.9
          },
          {
            id: 3,
            name: 'Cámara Profesional',
            price: 899.99,
            category: 'Fotografía',
            image: '/image/demos/ecom-product-3.jpg',
            rating: 5.0
          },
          {
            id: 4,
            name: 'Laptop Ultrabook',
            price: 1299.99,
            category: 'Computación',
            image: '/image/demos/ecom-product-4.jpg',
            rating: 4.7
          },
          {
            id: 5,
            name: 'Tablet Pro 12"',
            price: 799.99,
            category: 'Tablet',
            image: '/image/demos/ecom-product-5.jpg',
            rating: 4.6
          },
          {
            id: 6,
            name: 'Monitor 4K Ultra',
            price: 549.99,
            category: 'Monitor',
            image: '/image/demos/ecom-product-6.jpg',
            rating: 4.8
          },
          {
            id: 7,
            name: 'Teclado Mecánico RGB',
            price: 179.99,
            category: 'Accesorios',
            image: '/image/demos/ecom-product-7.jpg',
            rating: 4.9
          },
          {
            id: 8,
            name: 'Mouse Gaming Pro',
            price: 89.99,
            category: 'Gaming',
            image: '/image/demos/ecom-product-8.jpg',
            rating: 4.7
          }
        ]
      },
      
      categories: [
        { name: 'Electrónica', icon: '📱', count: 234 },
        { name: 'Moda', icon: '👔', count: 567 },
        { name: 'Hogar', icon: '🏠', count: 189 },
        { name: 'Deportes', icon: '⚽', count: 345 }
      ],
      
      testimonials: [
        {
          name: 'María González',
          avatar: '/image/demos/avatar-1.jpg',
          rating: 5,
          text: 'Excelente experiencia de compra. Los productos llegan rápido y en perfecto estado.'
        },
        {
          name: 'Carlos Ruiz',
          avatar: '/image/demos/avatar-2.jpg',
          rating: 5,
          text: 'La mejor tienda online que he usado. Atención al cliente excepcional.'
        }
      ]
    }
  },

  saas: {
    id: 'saas',
    name: 'SaaS',
    icon: '💼',
    heroType: 'value-proposition',
    sections: ['hero', 'features', 'pricing', 'integrations', 'faq', 'cta'],
    features: [
      'Dashboard completo con analytics',
      'Integraciones con +100 herramientas',
      'API REST documentada',
      'Reportes personalizables',
      'Soporte 24/7'
    ],
    cta: 'Empezar Gratis',
    mockContent: {
      heroTitle: 'Potencia Tu Negocio con Tecnología',
      heroSubtitle: 'Automatiza procesos y aumenta tu productividad en minutos',
      heroCTA: 'Probar Gratis 14 Días',
      heroSecondary: 'Ver Demo',
      
      features: {
        title: 'Todo lo que necesitas en una plataforma',
        items: [
          {
            icon: '📊',
            title: 'Analytics Avanzado',
            description: 'Visualiza métricas en tiempo real con dashboards personalizables'
          },
          {
            icon: '🔗',
            title: 'Integraciones',
            description: 'Conecta con tus herramientas favoritas sin código'
          },
          {
            icon: '🔒',
            title: 'Seguridad Enterprise',
            description: 'Cumple con GDPR, SOC2 y certificaciones internacionales'
          },
          {
            icon: '⚡',
            title: 'Automatización',
            description: 'Workflows inteligentes que ahorran horas de trabajo manual'
          },
          {
            icon: '📱',
            title: 'App Móvil',
            description: 'Gestiona tu negocio desde cualquier dispositivo'
          },
          {
            icon: '🎯',
            title: 'IA Integrada',
            description: 'Predicciones y recomendaciones basadas en machine learning'
          }
        ]
      },
      
      pricing: {
        title: 'Planes que Crecen Contigo',
        plans: [
          {
            name: 'Starter',
            price: 29,
            period: '/mes',
            description: 'Perfecto para empezar',
            features: [
              'Hasta 10 usuarios',
              '5 GB almacenamiento',
              'Soporte por email',
              'Integraciones básicas'
            ],
            cta: 'Comenzar',
            popular: false
          },
          {
            name: 'Professional',
            price: 99,
            period: '/mes',
            description: 'Para equipos en crecimiento',
            features: [
              'Usuarios ilimitados',
              '100 GB almacenamiento',
              'Soporte prioritario 24/7',
              'Todas las integraciones',
              'API completa',
              'Analytics avanzado'
            ],
            cta: 'Probar Gratis',
            popular: true
          },
          {
            name: 'Enterprise',
            price: 'Custom',
            period: '',
            description: 'Para grandes organizaciones',
            features: [
              'Todo en Professional',
              'Almacenamiento ilimitado',
              'Soporte dedicado',
              'SLA personalizado',
              'Onboarding personalizado',
              'Consultoría estratégica'
            ],
            cta: 'Contactar',
            popular: false
          }
        ]
      },
      
      integrations: [
        { name: 'Slack', icon: '💬' },
        { name: 'GitHub', icon: '🐙' },
        { name: 'Google Analytics', icon: '📊' },
        { name: 'Salesforce', icon: '☁️' },
        { name: 'Stripe', icon: '💳' },
        { name: 'Zapier', icon: '⚡' }
      ],
      
      faq: [
        {
          question: '¿Necesito tarjeta de crédito para probar?',
          answer: 'No, puedes iniciar tu prueba gratuita sin ingresar datos de pago.'
        },
        {
          question: '¿Puedo cambiar de plan en cualquier momento?',
          answer: 'Sí, puedes actualizar o cambiar tu plan cuando lo necesites.'
        },
        {
          question: '¿Ofrecen soporte en español?',
          answer: 'Sí, nuestro equipo de soporte está disponible en español 24/7.'
        }
      ]
    }
  },

  portfolio: {
    id: 'portfolio',
    name: 'Portfolio',
    icon: '🎨',
    heroType: 'personal-brand',
    sections: ['hero', 'projects', 'about', 'skills', 'contact'],
    features: [
      'Galería interactiva de proyectos',
      'Case studies detallados',
      'Formulario de contacto integrado',
      'Blog personal (opcional)',
      'Enlaces a redes sociales'
    ],
    cta: 'Ver Proyectos',
    mockContent: {
      heroTitle: 'Diseñador & Desarrollador Creativo',
      heroSubtitle: 'Transformo ideas en experiencias digitales memorables',
      heroCTA: 'Ver Mi Trabajo',
      heroSecondary: 'Contactar',
      
      about: {
        title: 'Sobre Mí',
        description: 'Con más de 5 años de experiencia en diseño y desarrollo web, ayudo a marcas a crear presencias digitales que impactan. Me especializo en interfaces intuitivas y código limpio.',
        stats: [
          { number: '50+', label: 'Proyectos Completados' },
          { number: '30+', label: 'Clientes Satisfechos' },
          { number: '5+', label: 'Años de Experiencia' },
          { number: '15+', label: 'Premios Ganados' }
        ]
      },
      
      projects: [
        {
          id: 1,
          title: 'E-commerce Fashion',
          category: 'Desarrollo Web',
          description: 'Plataforma de comercio electrónico con +10k productos y sistema de personalización',
          image: '/image/demos/portfolio-1.jpg',
          tags: ['React', 'Node.js', 'MongoDB'],
          year: 2024
        },
        {
          id: 2,
          title: 'Dashboard Analytics',
          category: 'UI/UX Design',
          description: 'Sistema de visualización de datos en tiempo real para startup fintech',
          image: '/image/demos/portfolio-2.jpg',
          tags: ['Figma', 'D3.js', 'Vue'],
          year: 2024
        },
        {
          id: 3,
          title: 'Brand Identity',
          category: 'Branding',
          description: 'Rediseño completo de identidad visual para agencia de marketing',
          image: '/image/demos/portfolio-3.jpg',
          tags: ['Illustrator', 'Photoshop'],
          year: 2023
        },
        {
          id: 4,
          title: 'Mobile App Health',
          category: 'App Design',
          description: 'Aplicación de seguimiento de salud con +50k usuarios activos',
          image: '/image/demos/portfolio-4.jpg',
          tags: ['React Native', 'Firebase'],
          year: 2023
        }
      ],
      
      skills: {
        title: 'Habilidades',
        categories: [
          {
            name: 'Frontend',
            items: ['React', 'Vue', 'Astro', 'TypeScript', 'Tailwind CSS']
          },
          {
            name: 'Backend',
            items: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB']
          },
          {
            name: 'Design',
            items: ['Figma', 'Adobe XD', 'Illustrator', 'After Effects']
          },
          {
            name: 'Tools',
            items: ['Git', 'Docker', 'AWS', 'Vercel', 'GitHub Actions']
          }
        ]
      },
      
      contact: {
        email: 'hola@portfolio.com',
        phone: '+34 600 123 456',
        social: [
          { name: 'GitHub', url: 'https://github.com', icon: 'github' },
          { name: 'LinkedIn', url: 'https://linkedin.com', icon: 'linkedin' },
          { name: 'Twitter', url: 'https://twitter.com', icon: 'twitter' },
          { name: 'Dribbble', url: 'https://dribbble.com', icon: 'dribbble' }
        ]
      }
    }
  }
};

// ============================================
// STYLE CONFIG
// ============================================

export const styleConfig = {
  classic: {
    id: 'classic',
    name: 'Clásico',
    icon: '🎩',
    description: 'Diseño tradicional y confiable',
    spacing: 'comfortable',         // padding/margin amplios
    typography: 'serif-headers',    // Headers serif, body sans
    colors: 'muted-palette',        // Colores apagados, profesionales
    animations: 'subtle',           // Fade-ins suaves
    characteristics: {
      fontFamily: {
        heading: "'Georgia', serif",
        body: "'Inter', sans-serif"
      },
      colorScheme: {
        primary: '#2C3E50',
        secondary: '#34495E',
        accent: '#3498DB',
        background: '#FFFFFF',
        text: '#2C3E50'
      },
      spacing: {
        section: '4rem',
        container: '2rem',
        element: '1.5rem'
      },
      borderRadius: '4px',
      shadows: 'soft'
    }
  },

  modern: {
    id: 'modern',
    name: 'Moderno',
    icon: '⚡',
    description: 'Bold y vibrante con gradientes',
    spacing: 'tight',
    typography: 'sans-bold',
    colors: 'vibrant-gradient',     // Gradientes, colores vibrantes
    animations: 'dynamic',          // Parallax, slide-ins
    characteristics: {
      fontFamily: {
        heading: "'Inter', sans-serif",
        body: "'Inter', sans-serif"
      },
      colorScheme: {
        primary: '#6366F1',
        secondary: '#8B5CF6',
        accent: '#EC4899',
        background: '#0F172A',
        text: '#F8FAFC'
      },
      spacing: {
        section: '3rem',
        container: '1.5rem',
        element: '1rem'
      },
      borderRadius: '12px',
      shadows: 'bold',
      gradients: ['linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)']
    }
  },

  minimal: {
    id: 'minimal',
    name: 'Minimal',
    icon: '◻️',
    description: 'Limpio y espacioso',
    spacing: 'generous',            // Mucho whitespace
    typography: 'mono-accents',     // Sans con acentos mono
    colors: 'monochrome',           // B/N con 1 color accent
    animations: 'micro',            // Solo micro-interacciones
    characteristics: {
      fontFamily: {
        heading: "'Roboto Mono', monospace",
        body: "'Inter', sans-serif"
      },
      colorScheme: {
        primary: '#000000',
        secondary: '#404040',
        accent: '#0066FF',
        background: '#FFFFFF',
        text: '#000000'
      },
      spacing: {
        section: '5rem',
        container: '3rem',
        element: '2rem'
      },
      borderRadius: '0px',
      shadows: 'none'
    }
  }
};

// ============================================
// VIEWPORT CONFIG
// ============================================

export const viewportConfig = {
  mobile: {
    id: 'mobile',
    name: 'Mobile',
    icon: '📱',
    width: 375,
    breakpoint: 'max-width: 768px'
  },
  tablet: {
    id: 'tablet',
    name: 'Tablet',
    icon: '📱',
    width: 768,
    breakpoint: 'min-width: 769px and max-width: 1024px'
  },
  desktop: {
    id: 'desktop',
    name: 'Desktop',
    icon: '💻',
    width: 1200,
    breakpoint: 'min-width: 1025px'
  }
};

// ============================================
// HELPER FUNCTIONS
// ============================================

export const getIndustry = (id) => industryConfig[id];
export const getStyle = (id) => styleConfig[id];
export const getViewport = (id) => viewportConfig[id];

export const getAllIndustries = () => Object.values(industryConfig);
export const getAllStyles = () => Object.values(styleConfig);
export const getAllViewports = () => Object.values(viewportConfig);
