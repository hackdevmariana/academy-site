<template>
  <div class="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
    <div class="px-4 py-6 sm:px-0">
      <!-- Breadcrumb -->
      <nav class="mb-8">
        <ol class="flex items-center space-x-2 text-sm text-gray-500">
          <li>
            <NuxtLink to="/cursos" class="hover:text-indigo-600">Cursos</NuxtLink>
          </li>
          <li>/</li>
          <li class="text-gray-900">{{ data?.title }}</li>
        </ol>
      </nav>

      <!-- Curso -->
      <article v-if="data" class="prose prose-lg max-w-none">
        <!-- Header del curso -->
        <header class="mb-8">
          <div class="flex items-center gap-4 mb-4">
            <span
              v-if="data.difficulty"
              :class="[
                'px-3 py-1 text-sm font-medium rounded',
                getDifficultyClass(data.difficulty)
              ]"
            >
              {{ data.difficulty }}
            </span>
            <span v-if="data.duration" class="text-sm text-gray-500">
              Duración: {{ data.duration }}
            </span>
          </div>
          
          <h1 class="text-4xl font-bold text-gray-900 mb-4">{{ data.title }}</h1>
          
          <div class="flex items-center text-sm text-gray-500 mb-4">
            <span>{{ formatDate(data.date) }}</span>
            <span class="mx-2">•</span>
            <span>Por {{ data.author }}</span>
          </div>
          
          <p v-if="data.description" class="text-xl text-gray-600 mb-6">
            {{ data.description }}
          </p>
          
          <div v-if="data.tags" class="flex flex-wrap gap-2 mb-6">
            <span
              v-for="tag in data.tags"
              :key="tag"
              class="px-3 py-1 bg-indigo-100 text-indigo-600 text-sm rounded"
            >
              {{ tag }}
            </span>
          </div>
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

        <!-- Contenido del curso -->
        <ContentRenderer :value="data" />

        <!-- Información adicional del curso -->
        <div class="mt-12 bg-gray-50 rounded-lg p-6">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">Información del Curso</h3>
          <div class="grid md:grid-cols-2 gap-4">
            <div v-if="data.difficulty">
              <span class="font-medium text-gray-700">Dificultad:</span>
              <span class="ml-2">{{ data.difficulty }}</span>
            </div>
            <div v-if="data.duration">
              <span class="font-medium text-gray-700">Duración:</span>
              <span class="ml-2">{{ data.duration }}</span>
            </div>
            <div v-if="data.author">
              <span class="font-medium text-gray-700">Instructor:</span>
              <span class="ml-2">{{ data.author }}</span>
            </div>
            <div v-if="data.date">
              <span class="font-medium text-gray-700">Fecha de publicación:</span>
              <span class="ml-2">{{ formatDate(data.date) }}</span>
            </div>
          </div>
        </div>

        <!-- Navegación entre cursos -->
        <div class="mt-12 pt-8 border-t border-gray-200">
          <div class="flex justify-between">
            <div v-if="prevCurso" class="flex-1 pr-4">
              <p class="text-sm text-gray-500 mb-1">Curso anterior</p>
              <NuxtLink
                :to="prevCurso._path"
                class="text-indigo-600 hover:text-indigo-800 font-medium"
              >
                {{ prevCurso.title }}
              </NuxtLink>
            </div>
            <div v-if="nextCurso" class="flex-1 pl-4 text-right">
              <p class="text-sm text-gray-500 mb-1">Siguiente curso</p>
              <NuxtLink
                :to="nextCurso._path"
                class="text-indigo-600 hover:text-indigo-800 font-medium"
              >
                {{ nextCurso.title }}
              </NuxtLink>
            </div>
          </div>
        </div>
      </article>

      <!-- Error si no se encuentra el curso -->
      <div v-else class="text-center py-12">
        <h1 class="text-2xl font-bold text-gray-900 mb-4">Curso no encontrado</h1>
        <p class="text-gray-600 mb-8">El curso que buscas no existe o ha sido movido.</p>
        <NuxtLink
          to="/cursos"
          class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md"
        >
          Volver a Cursos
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

// Obtener el curso actual
const { data } = await queryContent('/cursos', slug).findOne()

// Obtener todos los cursos para navegación
const { data: allCursos } = await queryContent('/cursos').find()

// Encontrar cursos anterior y siguiente
const currentIndex = allCursos.value?.findIndex(curso => curso._path === data.value?._path) ?? -1

const prevCurso = computed(() => {
  if (currentIndex > 0 && allCursos.value) {
    return allCursos.value[currentIndex - 1]
  }
  return null
})

const nextCurso = computed(() => {
  if (currentIndex >= 0 && allCursos.value && currentIndex < allCursos.value.length - 1) {
    return allCursos.value[currentIndex + 1]
  }
  return null
})

// Función para obtener clase CSS según dificultad
const getDifficultyClass = (difficulty: string) => {
  switch (difficulty) {
    case 'Principiante':
      return 'bg-green-100 text-green-800'
    case 'Intermedio':
      return 'bg-yellow-100 text-yellow-800'
    case 'Avanzado':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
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

// Meta tags para SEO
useHead({
  title: data.value?.title || 'Curso no encontrado',
  meta: [
    { name: 'description', content: data.value?.description || '' },
    { property: 'og:title', content: data.value?.title || '' },
    { property: 'og:description', content: data.value?.description || '' },
    { property: 'og:image', content: data.value?.image || '' }
  ]
})
</script>
