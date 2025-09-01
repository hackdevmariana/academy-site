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
  }
})