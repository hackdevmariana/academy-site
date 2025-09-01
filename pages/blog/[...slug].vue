<template>
  <div class="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
    <div class="px-4 py-6 sm:px-0">
      <!-- Breadcrumb -->
      <nav class="mb-8">
        <ol class="flex items-center space-x-2 text-sm text-gray-500">
          <li>
            <NuxtLink to="/blog" class="hover:text-indigo-600">Blog</NuxtLink>
          </li>
          <li>/</li>
          <li class="text-gray-900">{{ data?.title }}</li>
        </ol>
      </nav>

      <!-- Artículo -->
      <article v-if="data" class="prose prose-lg max-w-none">
        <!-- Header del artículo -->
        <header class="mb-8">
          <h1 class="text-4xl font-bold text-gray-900 mb-4">{{ data.title }}</h1>
          <div class="flex items-center text-sm text-gray-500 mb-4">
            <span>{{ formatDate(data.date) }}</span>
            <span class="mx-2">•</span>
            <span>Por {{ data.author }}</span>
            <span v-if="data.tags" class="mx-2">•</span>
            <div v-if="data.tags" class="flex flex-wrap gap-1">
              <span
                v-for="tag in data.tags"
                :key="tag"
                class="px-2 py-1 bg-indigo-100 text-indigo-600 text-xs rounded"
              >
                {{ tag }}
              </span>
            </div>
          </div>
          <p v-if="data.description" class="text-xl text-gray-600">
            {{ data.description }}
          </p>
        </header>

        <!-- Imagen destacada -->
        <div v-if="data.image" class="mb-8">
          <OptimizedImage
            :src="data.image"
            :alt="data.title"
            :width="800"
            :height="400"
            :loading="'eager'"
            :placeholder="true"
            :blur="50"
            :fit="'cover'"
            :quality="85"
            class="w-full h-64 rounded-lg"
          />
        </div>

        <!-- Contenido del artículo -->
        <ContentRenderer :value="data" />

        <!-- Navegación entre artículos -->
        <div class="mt-12 pt-8 border-t border-gray-200">
          <div class="flex justify-between">
            <div v-if="prevArticle" class="flex-1 pr-4">
              <p class="text-sm text-gray-500 mb-1">Artículo anterior</p>
              <NuxtLink
                :to="prevArticle._path"
                class="text-indigo-600 hover:text-indigo-800 font-medium"
              >
                {{ prevArticle.title }}
              </NuxtLink>
            </div>
            <div v-if="nextArticle" class="flex-1 pl-4 text-right">
              <p class="text-sm text-gray-500 mb-1">Siguiente artículo</p>
              <NuxtLink
                :to="nextArticle._path"
                class="text-indigo-600 hover:text-indigo-800 font-medium"
              >
                {{ nextArticle.title }}
              </NuxtLink>
            </div>
          </div>
        </div>
      </article>

      <!-- Error si no se encuentra el artículo -->
      <div v-else class="text-center py-12">
        <h1 class="text-2xl font-bold text-gray-900 mb-4">Artículo no encontrado</h1>
        <p class="text-gray-600 mb-8">El artículo que buscas no existe o ha sido movido.</p>
        <NuxtLink
          to="/blog"
          class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md"
        >
          Volver al Blog
        </NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth'
})

const route = useRoute()
const slug = route.params.slug as string

// Obtener el artículo actual
const { data } = await queryContent('/blog', slug).findOne()

// Obtener todos los artículos para navegación
const { data: allArticles } = await queryContent('/blog')
  .sort({ date: -1 })
  .find()

// Encontrar artículos anterior y siguiente
const currentIndex = allArticles.value?.findIndex(article => article._path === data.value?._path) ?? -1

const prevArticle = computed(() => {
  if (currentIndex > 0 && allArticles.value) {
    return allArticles.value[currentIndex - 1]
  }
  return null
})

const nextArticle = computed(() => {
  if (currentIndex >= 0 && allArticles.value && currentIndex < allArticles.value.length - 1) {
    return allArticles.value[currentIndex + 1]
  }
  return null
})

// Función para formatear fechas
const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

// Meta tags para SEO
useHead({
  title: data.value?.title || 'Artículo no encontrado',
  meta: [
    { name: 'description', content: data.value?.description || '' },
    { property: 'og:title', content: data.value?.title || '' },
    { property: 'og:description', content: data.value?.description || '' },
    { property: 'og:image', content: data.value?.image || '' }
  ]
})
</script>
