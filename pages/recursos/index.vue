<template>
  <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
    <div class="px-4 py-6 sm:px-0">
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-4">Recursos</h1>
        <p class="text-lg text-gray-600">
          Enlaces útiles, herramientas y recursos para desarrolladores.
        </p>
      </div>

      <!-- Lista de recursos -->
      <div class="space-y-8">
        <div
          v-for="recurso in recursos"
          :key="recurso._path"
          class="bg-white rounded-lg shadow-md p-6"
        >
          <h2 class="text-2xl font-semibold text-gray-900 mb-4">{{ recurso.title }}</h2>
          <p v-if="recurso.description" class="text-gray-600 mb-6">{{ recurso.description }}</p>
          
          <div class="space-y-6">
            <div
              v-for="category in recurso.categories"
              :key="category.name"
              class="border-l-4 border-indigo-500 pl-4"
            >
              <h3 class="text-lg font-medium text-gray-900 mb-3">{{ category.name }}</h3>
              <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <div
                  v-for="link in category.links"
                  :key="link.title"
                  class="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors"
                >
                  <h4 class="font-medium text-gray-900 mb-2">
                    <a
                      :href="link.url"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="hover:text-indigo-600 transition-colors"
                    >
                      {{ link.title }}
                    </a>
                  </h4>
                  <p class="text-sm text-gray-600">{{ link.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Mensaje si no hay recursos -->
      <div v-if="recursos.length === 0" class="text-center py-12">
        <p class="text-gray-500 text-lg">No hay recursos disponibles en este momento.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  middleware: 'auth'
})

// Obtener todos los recursos
const { data: recursos } = await queryContent('/recursos').find()
</script>
