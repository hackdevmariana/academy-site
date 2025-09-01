// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxt/icon',
    '@sidebase/nuxt-auth',
    '@nuxt/image',
    '@nuxt/eslint',
    '@nuxt/content',
  ],
  auth: {
    baseURL: process.env.AUTH_ORIGIN,
    provider: {
      type: 'authjs'
    }
  },
  runtimeConfig: {
    authSecret: process.env.AUTH_SECRET,
    public: {
      authOrigin: process.env.AUTH_ORIGIN
    }
  },
  content: {
    // Configuración del directorio de contenido
    sources: {
      content: {
        driver: 'fs',
        prefix: '/content', // URL base para el contenido
        base: resolve(__dirname, 'content')
      }
    },
    // Configuración de markdown
    markdown: {
      // Configuración de prism para syntax highlighting
      prism: {
        theme: 'prism-themes/themes/prism-one-dark.css'
      },
      // Configuración de remark plugins
      remarkPlugins: [
        'remark-breaks',
        'remark-gfm'
      ],
      // Configuración de rehype plugins
      rehypePlugins: [
        'rehype-external-links',
        'rehype-slug',
        'rehype-autolink-headings'
      ]
    },
    // Configuración de highlight
    highlight: {
      theme: 'github-dark',
      preload: ['json', 'js', 'ts', 'html', 'css', 'vue', 'bash', 'sql']
    },
    // Configuración de navegación
    navigation: {
      fields: ['navTitle']
    }
  },
  image: {
    // Configuración de calidad y formatos
    quality: 80,
    format: ['webp', 'avif', 'jpeg', 'png'],
    
    // Configuración de tamaños responsive
    screens: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      xxl: 1536,
    },
    
    // Configuración de densidades
    densities: [1, 2],
    
    // Configuración de proveedores
    providers: {
      // Proveedor local (archivos estáticos)
      local: {
        name: 'local',
        provider: 'ipx'
      },
      // Proveedor para imágenes externas
      unsplash: {
        name: 'unsplash',
        provider: 'ipx'
      },
      // Proveedor para imágenes de placeholder
      placeholder: {
        name: 'placeholder',
        provider: 'ipx'
      }
    },
    
    // Configuración de IPX (procesador de imágenes)
    ipx: {
      // Configuración de caché
      cacheDir: '.nuxt/image-cache',
      
      // Configuración de dominios permitidos
      domains: [
        'images.unsplash.com',
        'via.placeholder.com',
        'picsum.photos',
        'source.unsplash.com'
      ],
      
      // Configuración de formatos de salida
      output: {
        format: 'webp'
      },
      
      // Configuración de optimización
      sharp: {
        // Configuración de compresión
        jpeg: {
          quality: 80,
          progressive: true
        },
        png: {
          quality: 80,
          compressionLevel: 9
        },
        webp: {
          quality: 80,
          effort: 6
        },
        avif: {
          quality: 80,
          effort: 9
        }
      }
    },
    
    // Configuración de lazy loading
    loading: 'lazy',
    
    // Configuración de preload
    preload: false,
    
    // Configuración de placeholder
    placeholder: true,
    
    // Configuración de blur
    blur: 50,
    
    // Configuración de fit
    fit: 'cover',
    
    // Configuración de position
    position: 'center',
    
    // Configuración de background
    background: '#f3f4f6'
  }
})