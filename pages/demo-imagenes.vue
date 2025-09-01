<template>
  <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
    <div class="px-4 py-6 sm:px-0">
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-4">Demo de Optimización de Imágenes</h1>
        <p class="text-lg text-gray-600">
          Demostración de las funcionalidades de @nuxt/image con diferentes tipos de imágenes y optimizaciones.
        </p>
      </div>

      <!-- Sección 1: Imágenes Optimizadas -->
      <section class="mb-12">
        <h2 class="text-2xl font-semibold text-gray-900 mb-6">Imágenes Optimizadas</h2>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div class="bg-white rounded-lg shadow-md overflow-hidden">
            <OptimizedImage
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop"
              alt="Imagen optimizada 1"
              :width="400"
              :height="300"
              :loading="'lazy'"
              :placeholder="true"
              :blur="50"
              :quality="80"
              class="w-full h-48"
            />
            <div class="p-4">
              <h3 class="font-semibold text-gray-900">Imagen Optimizada</h3>
              <p class="text-sm text-gray-600">Con lazy loading y placeholder</p>
            </div>
          </div>

          <div class="bg-white rounded-lg shadow-md overflow-hidden">
            <OptimizedImage
              src="https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=300&fit=crop"
              alt="Imagen optimizada 2"
              :width="400"
              :height="300"
              :loading="'lazy'"
              :placeholder="true"
              :blur="50"
              :quality="85"
              :format="'webp'"
              class="w-full h-48"
            />
            <div class="p-4">
              <h3 class="font-semibold text-gray-900">Formato WebP</h3>
              <p class="text-sm text-gray-600">Optimizada para WebP</p>
            </div>
          </div>

          <div class="bg-white rounded-lg shadow-md overflow-hidden">
            <OptimizedImage
              src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=300&fit=crop"
              alt="Imagen optimizada 3"
              :width="400"
              :height="300"
              :loading="'eager'"
              :placeholder="true"
              :blur="50"
              :quality="90"
              :format="'avif'"
              class="w-full h-48"
            />
            <div class="p-4">
              <h3 class="font-semibold text-gray-900">Formato AVIF</h3>
              <p class="text-sm text-gray-600">Máxima compresión</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Sección 2: Imágenes Responsive -->
      <section class="mb-12">
        <h2 class="text-2xl font-semibold text-gray-900 mb-6">Imágenes Responsive</h2>
        <div class="bg-white rounded-lg shadow-md p-6">
          <ResponsiveImage
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop"
            alt="Imagen responsive"
            :width="1200"
            :height="600"
            aspect-ratio="2/1"
            :loading="'lazy'"
            :placeholder="true"
            :blur="50"
            :quality="85"
            class="rounded-lg"
          />
          <div class="mt-4">
            <h3 class="font-semibold text-gray-900">Imagen Responsive</h3>
            <p class="text-sm text-gray-600">Se adapta automáticamente a diferentes tamaños de pantalla</p>
          </div>
        </div>
      </section>

      <!-- Sección 3: Galería de Imágenes -->
      <section class="mb-12">
        <h2 class="text-2xl font-semibold text-gray-900 mb-6">Galería de Imágenes</h2>
        <div class="bg-white rounded-lg shadow-md p-6">
          <ImageGallery :images="galleryImages" />
        </div>
      </section>

      <!-- Sección 4: Imágenes Placeholder -->
      <section class="mb-12">
        <h2 class="text-2xl font-semibold text-gray-900 mb-6">Imágenes Placeholder</h2>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="bg-white rounded-lg shadow-md overflow-hidden">
            <PlaceholderImage
              :width="300"
              :height="200"
              alt="Placeholder 1"
              placeholder-text="Imagen 1"
              aspect-ratio="3/2"
            />
            <div class="p-4">
              <h3 class="font-semibold text-gray-900">Placeholder 1</h3>
              <p class="text-sm text-gray-600">300 × 200</p>
            </div>
          </div>

          <div class="bg-white rounded-lg shadow-md overflow-hidden">
            <PlaceholderImage
              :width="400"
              :height="300"
              alt="Placeholder 2"
              placeholder-text="Imagen 2"
              aspect-ratio="4/3"
              background-color="#3b82f6"
              text-color="#ffffff"
            />
            <div class="p-4">
              <h3 class="font-semibold text-gray-900">Placeholder 2</h3>
              <p class="text-sm text-gray-600">400 × 300</p>
            </div>
          </div>

          <div class="bg-white rounded-lg shadow-md overflow-hidden">
            <PlaceholderImage
              :width="500"
              :height="400"
              alt="Placeholder 3"
              placeholder-text="Imagen 3"
              aspect-ratio="5/4"
              background-color="#10b981"
              text-color="#ffffff"
            />
            <div class="p-4">
              <h3 class="font-semibold text-gray-900">Placeholder 3</h3>
              <p class="text-sm text-gray-600">500 × 400</p>
            </div>
          </div>

          <div class="bg-white rounded-lg shadow-md overflow-hidden">
            <PlaceholderImage
              :width="600"
              :height="300"
              alt="Placeholder 4"
              placeholder-text="Imagen 4"
              aspect-ratio="2/1"
              background-color="#f59e0b"
              text-color="#ffffff"
            />
            <div class="p-4">
              <h3 class="font-semibold text-gray-900">Placeholder 4</h3>
              <p class="text-sm text-gray-600">600 × 300</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Sección 5: Comparación de Formatos -->
      <section class="mb-12">
        <h2 class="text-2xl font-semibold text-gray-900 mb-6">Comparación de Formatos</h2>
        <div class="grid md:grid-cols-3 gap-6">
          <div class="bg-white rounded-lg shadow-md overflow-hidden">
            <NuxtImg
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop"
              alt="JPEG"
              :width="400"
              :height="300"
              :format="'jpeg'"
              :quality="80"
              class="w-full h-48 object-cover"
            />
            <div class="p-4">
              <h3 class="font-semibold text-gray-900">JPEG</h3>
              <p class="text-sm text-gray-600">Formato tradicional, amplia compatibilidad</p>
            </div>
          </div>

          <div class="bg-white rounded-lg shadow-md overflow-hidden">
            <NuxtImg
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop"
              alt="WebP"
              :width="400"
              :height="300"
              :format="'webp'"
              :quality="80"
              class="w-full h-48 object-cover"
            />
            <div class="p-4">
              <h3 class="font-semibold text-gray-900">WebP</h3>
              <p class="text-sm text-gray-600">Mejor compresión, soporte moderno</p>
            </div>
          </div>

          <div class="bg-white rounded-lg shadow-md overflow-hidden">
            <NuxtImg
              src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop"
              alt="AVIF"
              :width="400"
              :height="300"
              :format="'avif'"
              :quality="80"
              class="w-full h-48 object-cover"
            />
            <div class="p-4">
              <h3 class="font-semibold text-gray-900">AVIF</h3>
              <p class="text-sm text-gray-600">Máxima compresión, futuro del web</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Información técnica -->
      <section class="bg-gray-50 rounded-lg p-6">
        <h2 class="text-2xl font-semibold text-gray-900 mb-4">Información Técnica</h2>
        <div class="grid md:grid-cols-2 gap-6">
          <div>
            <h3 class="font-semibold text-gray-900 mb-2">Optimizaciones Aplicadas</h3>
            <ul class="text-sm text-gray-600 space-y-1">
              <li>• Lazy loading automático</li>
              <li>• Placeholders con blur</li>
              <li>• Formatos modernos (WebP, AVIF)</li>
              <li>• Compresión inteligente</li>
              <li>• Responsive images</li>
              <li>• Caché optimizado</li>
            </ul>
          </div>
          <div>
            <h3 class="font-semibold text-gray-900 mb-2">Beneficios</h3>
            <ul class="text-sm text-gray-600 space-y-1">
              <li>• Mejor rendimiento</li>
              <li>• Menor uso de ancho de banda</li>
              <li>• Mejor experiencia de usuario</li>
              <li>• SEO optimizado</li>
              <li>• Carga progresiva</li>
              <li>• Fallbacks automáticos</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth'
})

// Datos para la galería
const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop',
    alt: 'Imagen 1',
    title: 'Desarrollo Web',
    description: 'Tecnologías modernas para el desarrollo web'
  },
  {
    src: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800&h=600&fit=crop',
    alt: 'Imagen 2',
    title: 'Vue.js',
    description: 'Framework progresivo para interfaces de usuario'
  },
  {
    src: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=600&fit=crop',
    alt: 'Imagen 3',
    title: 'Autenticación',
    description: 'Seguridad y autenticación en aplicaciones web'
  },
  {
    src: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    alt: 'Imagen 4',
    title: 'Análisis de Datos',
    description: 'Visualización y análisis de datos'
  }
]
</script>
