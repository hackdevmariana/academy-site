// Configuración avanzada de @nuxt/image
export const imageConfig = {
  // Configuración de calidad por tipo de imagen
  quality: {
    hero: 90,
    thumbnail: 70,
    gallery: 85,
    avatar: 80,
    default: 80
  },
  
  // Configuración de formatos por dispositivo
  formats: {
    modern: ['avif', 'webp'],
    fallback: ['jpeg', 'png'],
    all: ['avif', 'webp', 'jpeg', 'png']
  },
  
  // Configuración de tamaños responsive
  breakpoints: {
    mobile: 320,
    tablet: 768,
    desktop: 1024,
    wide: 1280,
    ultra: 1536
  },
  
  // Configuración de densidades
  densities: {
    standard: [1],
    retina: [1, 2],
    high: [1, 2, 3]
  },
  
  // Configuración de fit por contexto
  fit: {
    hero: 'cover',
    thumbnail: 'cover',
    gallery: 'cover',
    avatar: 'cover',
    logo: 'contain',
    default: 'cover'
  },
  
  // Configuración de position por contexto
  position: {
    hero: 'center',
    thumbnail: 'center',
    gallery: 'center',
    avatar: 'center',
    logo: 'center',
    default: 'center'
  },
  
  // Configuración de blur por contexto
  blur: {
    placeholder: 50,
    loading: 20,
    error: 0
  },
  
  // Configuración de background por contexto
  background: {
    light: '#f3f4f6',
    dark: '#1f2937',
    primary: '#3b82f6',
    secondary: '#6b7280'
  }
}

// Función helper para obtener configuración por contexto
export function getImageConfig(context: keyof typeof imageConfig.quality) {
  return {
    quality: imageConfig.quality[context] || imageConfig.quality.default,
    format: imageConfig.formats.modern,
    fit: imageConfig.fit[context] || imageConfig.fit.default,
    position: imageConfig.position[context] || imageConfig.position.default,
    blur: imageConfig.blur.placeholder,
    background: imageConfig.background.light
  }
}

// Función helper para generar sizes responsive
export function generateResponsiveSizes(breakpoints: string[] = ['sm', 'md', 'lg', 'xl']) {
  return breakpoints.map(bp => {
    const size = imageConfig.breakpoints[bp as keyof typeof imageConfig.breakpoints]
    return `${bp}:${size}px`
  }).join(' ')
}
