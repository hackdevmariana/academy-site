<template>
  <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
    <div class="px-4 py-6 sm:px-0">
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-4">Cursos</h1>
        <p class="text-lg text-gray-600">
          Aprende nuevas habilidades con nuestros cursos especializados.
        </p>
      </div>

      <!-- Filtros -->
      <div class="mb-8">
        <div class="flex flex-wrap gap-4">
          <select
            v-model="selectedDifficulty"
            class="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Todas las dificultades</option>
            <option value="Principiante">Principiante</option>
            <option value="Intermedio">Intermedio</option>
            <option value="Avanzado">Avanzado</option>
          </select>
          
          <select
            v-model="selectedDuration"
            class="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Todas las duraciones</option>
            <option value="1 semana">1 semana</option>
            <option value="2 semanas">2 semanas</option>
            <option value="4 semanas">4 semanas</option>
            <option value="8 semanas">8 semanas</option>
          </select>
        </div>
      </div>

      <!-- Lista de cursos -->
      <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="curso in filteredCursos"
          :key="curso._path"
          class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
        >
          <div v-if="curso.image" class="h-48 bg-gray-200">
            <OptimizedImage
              :src="curso.image"
              :alt="curso.title"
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
            <div class="flex items-center justify-between mb-2">
              <span
                v-if="curso.difficulty"
                :class="[
                  'px-2 py-1 text-xs font-medium rounded',
                  getDifficultyClass(curso.difficulty)
                ]"
              >
                {{ curso.difficulty }}
              </span>
              <span v-if="curso.duration" class="text-sm text-gray-500">
                {{ curso.duration }}
              </span>
            </div>
            
            <h2 class="text-xl font-semibold text-gray-900 mb-3">
              <NuxtLink
                :to="curso._path"
                class="hover:text-indigo-600 transition-colors"
              >
                {{ curso.title }}
              </NuxtLink>
            </h2>
            
            <p class="text-gray-600 mb-4">{{ curso.description }}</p>
            
            <div class="flex items-center justify-between">
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="tag in curso.tags"
                  :key="tag"
                  class="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                >
                  {{ tag }}
                </span>
              </div>
              <NuxtLink
                :to="curso._path"
                class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Ver Curso
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>

      <!-- Mensaje si no hay cursos -->
      <div v-if="filteredCursos.length === 0" class="text-center py-12">
        <p class="text-gray-500 text-lg">No se encontraron cursos con los filtros seleccionados.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth'
})

// Obtener todos los cursos
const { data: cursos } = await queryContent('/cursos').find()

// Filtros
const selectedDifficulty = ref('')
const selectedDuration = ref('')

// Filtrar cursos
const filteredCursos = computed(() => {
  let filtered = cursos.value || []
  
  if (selectedDifficulty.value) {
    filtered = filtered.filter(curso => curso.difficulty === selectedDifficulty.value)
  }
  
  if (selectedDuration.value) {
    filtered = filtered.filter(curso => curso.duration === selectedDuration.value)
  }
  
  return filtered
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
</script>
