<template>
  <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
    <div class="px-4 py-6 sm:px-0">
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-4">Blog</h1>
        <p class="text-lg text-gray-600">
          Artículos, tutoriales y noticias sobre desarrollo web y tecnología.
        </p>
      </div>

      <!-- Filtros -->
      <div class="mb-8">
        <div class="flex flex-wrap gap-2">
          <button
            v-for="tag in availableTags"
            :key="tag"
            @click="toggleTag(tag)"
            :class="[
              'px-3 py-1 rounded-full text-sm font-medium transition-colors',
              selectedTags.includes(tag)
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            ]"
          >
            {{ tag }}
          </button>
        </div>
      </div>

      <!-- Lista de artículos -->
      <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="article in filteredArticles"
          :key="article._path"
          class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
        >
          <div v-if="article.image" class="h-48 bg-gray-200">
            <OptimizedImage
              :src="article.image"
              :alt="article.title"
              :width="400"
              :height="192"
              :loading="'lazy'"
              :placeholder="true"
              :blur="50"
              :fit="'cover'"
              :quality="80"
              class="w-full h-full"
            />
          </div>
          <div class="p-6">
            <div class="flex items-center text-sm text-gray-500 mb-2">
              <span>{{ formatDate(article.date) }}</span>
              <span class="mx-2">•</span>
              <span>{{ article.author }}</span>
            </div>
            <h2 class="text-xl font-semibold text-gray-900 mb-3">
              <NuxtLink
                :to="article._path"
                class="hover:text-indigo-600 transition-colors"
              >
                {{ article.title }}
              </NuxtLink>
            </h2>
            <p class="text-gray-600 mb-4">{{ article.description }}</p>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tag in article.tags"
                :key="tag"
                class="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </article>
      </div>

      <!-- Mensaje si no hay artículos -->
      <div v-if="filteredArticles.length === 0" class="text-center py-12">
        <p class="text-gray-500 text-lg">No se encontraron artículos con los filtros seleccionados.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth'
})

// Obtener todos los artículos del blog
const { data: articles } = await queryContent('/blog')
  .sort({ date: -1 })
  .find()

// Extraer tags únicos
const availableTags = computed(() => {
  const tags = new Set<string>()
  articles.value?.forEach(article => {
    if (article.tags) {
      article.tags.forEach((tag: string) => tags.add(tag))
    }
  })
  return Array.from(tags).sort()
})

// Tags seleccionados
const selectedTags = ref<string[]>([])

// Filtrar artículos por tags
const filteredArticles = computed(() => {
  if (selectedTags.value.length === 0) {
    return articles.value
  }
  return articles.value?.filter(article => 
    article.tags?.some((tag: string) => selectedTags.value.includes(tag))
  )
})

// Función para alternar tags
const toggleTag = (tag: string) => {
  const index = selectedTags.value.indexOf(tag)
  if (index > -1) {
    selectedTags.value.splice(index, 1)
  } else {
    selectedTags.value.push(tag)
  }
}

// Función para formatear fechas
const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}
</script>
